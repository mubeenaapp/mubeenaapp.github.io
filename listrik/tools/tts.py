"""Make the Indonesian voiceover for listrik/naskah.json with Piper (offline VITS voice id_ID news_tts).

The VITS graph is patched so that it also returns its per-phoneme durations (w_ceil, in frames of 256 samples).
Spaces are phonemes too, so every word gets an exact start and end time with no speech recognition.

usage: python3 tts.py MODEL.onnx CONFIG.json naskah.json OUTDIR [length_scale]
writes OUTDIR/voice.wav (22.05 kHz mono), OUTDIR/timing.json (beats, lines and words) and OUTDIR/voice.srt
"""
import json, sys, wave
import numpy as np
import onnx, onnxruntime as ort
from piper import PiperVoice
from piper.phoneme_ids import phonemes_to_ids

model, config, script, outdir = sys.argv[1:5]
length_scale = float(sys.argv[5]) if len(sys.argv) > 5 else 1.08
HOP = 256

voice = PiperVoice.load(model, config_path=config)
SR = voice.config.sample_rate
idmap = voice.config.phoneme_id_map

g = onnx.load(model)
if 'w_ceil' not in [o.name for o in g.graph.output]:
    g.graph.output.append(onnx.helper.make_tensor_value_info('w_ceil', onnx.TensorProto.FLOAT, None))
sess = ort.InferenceSession(g.SerializeToString(), providers=['CPUExecutionProvider'])

S = json.load(open(script))
say = S.get('say', {})


def speak(text):
    """-> (audio float32, list of (start, end) in seconds for every whitespace word of text)"""
    spoken = ' '.join(say[w.rstrip('.,')] + w[len(w.rstrip('.,')):] if w.rstrip('.,') in say else w for w in text.split())
    sents = voice.phonemize(spoken)
    phon = [p for s in sents for p in (s + [' '])][:-1]
    ids = phonemes_to_ids(phon, idmap)
    audio, dur = sess.run(None, {
        'input': np.array([ids], dtype=np.int64),
        'input_lengths': np.array([len(ids)], dtype=np.int64),
        'scales': np.array([0.6, length_scale, 0.7], dtype=np.float32),
    })
    audio = audio.reshape(-1)
    dur = dur.reshape(-1) * HOP / SR
    # ids: ^ _ p0 _ p1 _ ... pn _ $   -> phoneme k sits at index 2 + 2k, and owns its following pad
    t = np.concatenate([[0], np.cumsum(dur)])
    words, cur = [], None
    for k, p in enumerate(phon):
        a, b = t[2 + 2 * k], t[2 + 2 * k + 2]
        if p == ' ':
            if cur: words.append(cur); cur = None
            continue
        if p in ',.;:!?':
            continue
        cur = [a, b] if cur is None else [cur[0], b]
    if cur: words.append(cur)
    n = len(text.split())
    if len(words) != n:
        print('WARNING word count', len(words), 'vs', n, ':', text, file=sys.stderr)
    return audio, words


SIL = lambda s: np.zeros(int(round(s * SR)), dtype=np.float32)
LEAD, LINE_GAP = 0.45, 0.42
chunks, T = [SIL(LEAD)], LEAD
out = {'sampleRate': SR, 'beats': []}
for bi, beat in enumerate(S['beats']):
    B = {'id': beat['id'], 'lines': []}
    for li, line in enumerate(beat['lines']):
        audio, words = speak(line)
        # trim the model's own lead and tail silence to 60 ms either side of the speech
        s0 = max(0, int((words[0][0] - 0.06) * SR)); s1 = min(len(audio), int((words[-1][1] + 0.09) * SR))
        audio = audio[s0:s1]; off = T - s0 / SR
        toks = line.split()
        W = [{'w': toks[i] if i < len(toks) else '?', 't0': round(a + off, 3), 't1': round(b + off, 3)} for i, (a, b) in enumerate(words)]
        B['lines'].append({'text': line, 't0': W[0]['t0'], 't1': W[-1]['t1'], 'words': W})
        chunks.append(audio); T += len(audio) / SR
        last = li == len(beat['lines']) - 1
        gap = beat['pause'] if last else LINE_GAP
        if last and bi == len(S['beats']) - 1: gap = 1.2
        chunks.append(SIL(gap)); T += gap
    B['t0'] = B['lines'][0]['t0']; B['t1'] = B['lines'][-1]['t1']
    out['beats'].append(B)
out['end'] = round(T, 3)

pcm = np.concatenate(chunks)
pcm = pcm / max(1e-6, np.abs(pcm).max()) * 0.89
with wave.open(f'{outdir}/voice.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((pcm * 32767).astype('<i2').tobytes())
json.dump(out, open(f'{outdir}/timing.json', 'w'), ensure_ascii=False, indent=1)

def ts(x):
    ms = int(round(x * 1000)); return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}'
n = 0
with open(f'{outdir}/voice.srt', 'w') as f:
    for B in out['beats']:
        for L in B['lines']:
            n += 1; f.write(f"{n}\n{ts(L['t0'])} --> {ts(L['t1'])}\n{L['text']}\n\n")
print('duration', round(T, 2), 's,', n, 'lines')
for B in out['beats']: print(f"{B['id']:10s} {B['t0']:7.2f} {B['t1']:7.2f}")
