"""Build the self-contained player (index.html) from tools/player.template.html, the STAGE and SOUND kits and style.js."""
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / 'tools/player.template.html').read_text()
for key, f in [('/*@STAGE@*/', 'lib/stage.js'), ('/*@SOUND@*/', 'lib/sound.js'), ('/*@STYLE@*/', 'style.js')]:
    src = (root / f).read_text()
    assert '</script' not in src.lower(), f
    assert html.count(key) == 1, key
    html = html.replace(key, src.rstrip('\n'))
(root / 'index.html').write_text(html)
print('index.html', len(html), 'bytes')
