{
  // ================================================================ content (change this block for a new take or topic)
  // The voiceover, word by word: "word@start", and the last word of each line "word@start-end" (seconds).
  // Every move and every sound reads its time from this table through cue(), so a new take only means pasting its
  // word times here.
  const TIMING = [
    { id: "atom", lines: [
      "Semua@0.510 benda@0.940 di@1.288 sekitar@1.439 kita@1.903 tersusun@2.263 dari@2.890 butiran@3.180 yang@3.656 sangat@3.831 kecil,@4.225 bernama@4.992 atom.@5.479-5.920",
      "Atom@6.490 begitu@6.862 kecil,@7.303 sehingga@7.942 tidak@8.522 bisa@8.777 dilihat@9.114 dengan@9.660 mata.@9.915-10.310",
    ] },
    { id: "isi", lines: [
      "Di@11.360 tengah@11.499 atom@11.894 ada@12.266 inti.@12.591-13.067",
      "Inti@13.637 atom@14.008 berisi@14.380 proton,@14.751 yang@15.320 bermuatan@15.529 positif,@16.179 dan@16.992 neutron,@17.213 yang@17.874 tidak@18.037 bermuatan.@18.362-19.035",
      "Di@19.605 sekeliling@19.756 inti,@20.360 bergerak@20.790 elektron,@21.289 yang@21.858 bermuatan@22.067 negatif.@22.682-23.367",
      "Muatan@23.937 positif@24.436 dan@25.144 negatif@25.307 saling@25.887 tarik-menarik,@26.259 sehingga@27.153 elektron@27.710 tetap@28.221 berada@28.581 di@29.034 dekat@29.138 inti.@29.521-29.951",
    ] },
    { id: "konduktor", lines: [
      "Kabel@31.001 listrik@31.338 terbuat@31.814 dari@32.348 logam@32.592 tembaga.@33.091-33.683",
      "Pada@34.253 atom@34.520 tembaga,@34.868 elektron@35.634 yang@36.145 paling@36.308 luar@36.610 terikat@36.981 lemah.@37.399-37.817",
      "Elektron@38.387 ini@38.991 bisa@39.328 lepas,@39.618 lalu@40.303 berpindah@40.663 bebas@41.255 dari@41.673 satu@41.940 atom@42.311 ke@42.706 atom@42.845 lain.@43.240-43.670",
      "Bahan@44.240 seperti@44.634 ini@45.157 disebut@45.494 konduktor.@46.004-46.689",
    ] },
    { id: "isolator", lines: [
      "Tembaga@47.739 itu@48.181 dibungkus@48.494 plastik.@49.063-49.585",
      "Di@50.135 dalam@50.263 plastik,@50.646 elektron@51.261 terikat@51.772 kuat@52.225 pada@52.596 atomnya,@52.863 sehingga@53.781 tidak@54.361 bisa@54.663 mengalir.@54.965-55.545",
      "Bahan@56.115 seperti@56.533 ini@57.009 disebut@57.311 isolator.@57.880-58.658",
      "Isolator@59.228 membuat@60.041 kabel@60.528 aman@60.993 untuk@61.376 disentuh.@61.724-62.270",
    ] },
    { id: "tegangan", lines: [
      "Tanpa@63.520 dorongan,@63.949 elektron@64.599 bebas@65.075 di@65.482 dalam@65.633 tembaga@65.981 hanya@66.445 bergerak@66.829 acak,@67.316 ke@67.839 segala@67.990 arah.@68.419-68.756",
      "Supaya@69.326 mengalir@69.860 ke@70.336 satu@70.475 arah,@70.858 elektron@71.311 perlu@71.845 didorong,@72.159 dan@72.960 dorongan@73.180 itu@73.668 datang@73.970 dari@74.399 baterai.@74.666-75.212",
      "Reaksi@75.782 kimia@76.328 di@76.815 dalam@76.943 baterai@77.268 mengumpulkan@77.779 elektron@78.545 di@79.044 kutub@79.172 negatif.@79.555-80.205",
      "Kekuatan@80.775 dorongannya@81.460 disebut@82.145 tegangan,@82.645 dan@83.295 diukur@83.504 dalam@84.061 volt.@84.444-84.723",
      "Baterai@85.293 ini@85.815 tegangannya@86.140 satu@86.814 koma@87.197 lima@87.534 volt.@87.893-88.207",
    ] },
    { id: "arus", lines: [
      "Sekarang,@89.457 kita@90.072 sambungkan@90.386 kabel@91.036 dari@91.431 kutub@91.698 negatif@92.081 baterai@92.661 ke@93.207 lampu,@93.311 lalu@93.950 dari@94.322 lampu@94.600 kembali@95.053 ke@95.564 kutub@95.703 positif.@96.086-96.760",
      "Jalur@97.330 yang@97.771 tersambung@97.922 tanpa@98.630 putus@99.071 ini@99.454 disebut@99.826 rangkaian@100.371 tertutup.@100.952-101.463",
      "Elektron@102.033 mengalir@102.544 dari@103.078 kutub@103.333 negatif,@103.681 melewati@104.599 lampu,@105.179 menuju@105.690 kutub@106.189 positif.@106.526-107.153",
      "Aliran@107.723 elektron@108.245 inilah@108.837 yang@109.302 disebut@109.487 arus@110.010 listrik.@110.358-110.799",
    ] },
    { id: "lampu", lines: [
      "Di@111.949 dalam@112.089 lampu@112.472 ada@112.901 kawat@113.203 yang@113.621 sangat@113.772 tipis,@114.155 bernama@114.736 filamen.@115.281-115.850",
      "Saat@116.420 arus@116.838 listrik@117.163 melewatinya,@117.616 filamen@118.719 menjadi@119.160 sangat@119.601 panas,@119.985 lebih@120.484 dari@120.786 dua@121.053 ribu@121.297 derajat@121.587 Celsius,@122.040 sampai@122.841 berpijar@123.328 dan@123.932 memancarkan@124.118 cahaya.@124.861-125.476",
    ] },
    { id: "buka", lines: [
      "Untuk@126.626 memutus@126.974 dan@127.508 menyambung@127.671 rangkaian,@128.228 kita@128.995 memakai@129.343 sakelar.@129.854-130.423",
      "Saat@130.993 sakelar@131.422 dibuka,@131.933 rangkaian@132.688 terputus.@133.280-133.976",
      "Elektron@134.546 berhenti@135.092 mengalir,@135.626 dan@136.404 lampu@136.578 pun@137.042 padam.@137.309-137.716",
    ] },
    { id: "tutup", lines: [
      "Saat@138.966 sakelar@139.384 ditutup@139.906 lagi,@140.417 rangkaian@140.812 kembali@141.369 tertutup.@141.845-142.344",
      "Elektron@142.914 di@143.483 dalam@143.611 kabel@144.006 sebenarnya@144.389 bergerak@145.085 sangat@145.585 pelan.@145.968-146.339",
      "Tetapi@146.909 semua@147.408 elektron@147.873 di@148.349 sepanjang@148.488 kabel@149.080 terdorong@149.463 pada@150.032 saat@150.334 yang@150.729 sama,@150.926 sehingga@151.658 lampu@152.180 langsung@152.587 menyala.@153.028-153.515",
    ] },
    { id: "hasil", lines: [
      "Jadi,@154.665 arus@155.315 listrik@155.664 adalah@156.140 aliran@156.685 elektron@157.208 di@157.730 dalam@157.846 rangkaian@158.218 tertutup.@158.787-159.332",
      "Baterai@159.882 memberi@160.428 dorongan,@160.881 kabel@161.682 menjadi@162.018 jalannya,@162.506 dan@163.435 lampu@163.632 mengubah@164.073 energi@164.700 listrik@165.188 menjadi@165.629 panas@166.105 dan@166.558 cahaya.@166.779-167.359",
    ] },
  ];
  // What the picture does in each beat (one idea each). t0 and t1 of every beat come from TIMING.
  const SHOW = {
    atom: 'One copper atom floats over the sand table: a nucleus, four shells of cut-gem electrons. Flag 1 ATOM.',
    isi: 'Close on the nucleus: INTI, PROTON (+), NEUTRON (0); pull back to the shells: ELEKTRON (-); pulses run from the electrons to the nucleus: TARIK-MENARIK.',
    konduktor: 'A copper bar unfolds under the atom and fills with copper atoms (TEMBAGA). The outermost electron flashes, breaks away and hops from atom to atom; every copper atom lets one go. The big atom shrinks into its place. Flag 2 KONDUKTOR.',
    isolator: 'Red plastic wraps the copper (PLASTIK). Close on the cut plastic: its electrons only circle their own atoms, the copper electrons bounce off it. Flag 3 ISOLATOR.',
    tegangan: 'Low along the copper: electrons wander every way. The camera rises, a 1.5 V battery pops up; electrons pile up on its minus end (KUTUB NEGATIF). Flag 4 TEGANGAN. "1,5 V" is stamped on the battery.',
    arus: 'Crane up: the wire unfolds from the minus pole along the table to a bulb, back past a switch to the plus pole (KUTUB POSITIF). The loop closes: the bulb lights and every electron starts to drift. Flag 5 RANGKAIAN TERTUTUP; a light runs the route minus -> bulb -> plus. Flag 6 ARUS LISTRIK.',
    lampu: 'Into the bulb: the coiled wire glows (FILAMEN), the electrons squeeze through it, "> 2.000 °C", the glow swells.',
    buka: 'Over to the knife switch. Flag 7 SAKELAR. The blade swings up (TERBUKA): the electrons stop, the bulb goes dark, the table cools.',
    tutup: 'The blade drops (TERTUTUP): the bulb lights at once. Low along the wire: the electrons only creep. Crane up: all electrons in the loop flash together and the bulb flares.',
    hasil: 'Out to the whole circuit glowing in the evening light: the battery pulses, a sheen runs the wire, the bulb glows. Hold.',
  };
  const BEATS = TIMING.map((b) => {
    const lines = b.lines.map((s) => {
      const words = s.split(' ').map((tok) => { const m = /^(.*)@([\d.]+)(?:-([\d.]+))?$/.exec(tok); return { w: m[1], t: +m[2], end: m[3] ? +m[3] : null }; });
      return { words, t0: words[0].t, t1: words[words.length - 1].end, text: words.map((w) => w.w).join(' ') };
    });
    return { id: b.id, lines, t0: lines[0].t0, t1: lines[lines.length - 1].t1, show: SHOW[b.id] };
  });
  const BEAT = Object.fromEntries(BEATS.map((b) => [b.id, b]));
  const norm = (w) => w.toLowerCase().replace(/[.,!?]/g, '');
  // the time of the nth time `word` is spoken in a beat
  function cue(beat, word, nth = 1) {
    let n = 0;
    for (const l of BEAT[beat].lines) for (const w of l.words) if (norm(w.w) === word && ++n === nth) return w.t;
    throw new Error('no cue: ' + beat + ' / ' + word + ' #' + nth);
  }
  const LEAD = 0.1;   // a visual lands this long before its word (never after it)
  // One schedule (seconds) for picture and sound.
  const T = {
    muncul: cue('atom', 'butiran') - LEAD,               // the atom grows out of a speck: nucleus, then shell by shell
    atom: cue('atom', 'atom') - LEAD,                    // flag 1
    inti: cue('isi', 'inti') - LEAD,
    proton: cue('isi', 'proton') - LEAD, protonQ: cue('isi', 'positif') - LEAD,
    neutron: cue('isi', 'neutron') - LEAD, neutronQ: cue('isi', 'tidak') - LEAD,
    elektron: cue('isi', 'elektron') - LEAD, elektronQ: cue('isi', 'negatif') - LEAD,
    plus: cue('isi', 'positif', 2) - LEAD, minus: cue('isi', 'negatif', 2) - LEAD, tarik: cue('isi', 'tarik-menarik') - LEAD,
    isiEnd: BEAT.isi.t1,
    kabel: cue('konduktor', 'kabel') - LEAD,             // the copper bar unfolds under the atom
    tembaga: cue('konduktor', 'tembaga') - LEAD,
    luar: cue('konduktor', 'luar') - LEAD, lemah: cue('konduktor', 'lemah') - LEAD,
    lepas: cue('konduktor', 'lepas') - LEAD,             // the outer electron breaks away
    pindah: cue('konduktor', 'berpindah') - LEAD,
    konduktor: cue('konduktor', 'konduktor') - LEAD,     // flag 2
    bungkus: cue('isolator', 'dibungkus') - LEAD, plastik: cue('isolator', 'plastik') - LEAD,
    kuat: cue('isolator', 'kuat') - LEAD, alir: cue('isolator', 'mengalir') - LEAD,
    isolator: cue('isolator', 'isolator') - LEAD,        // flag 3
    acak: cue('tegangan', 'acak') - LEAD,
    baterai: cue('tegangan', 'baterai') - 0.2,           // the battery pops up
    kumpul: cue('tegangan', 'mengumpulkan') - LEAD, kutubNeg: cue('tegangan', 'kutub') - LEAD,
    tegangan: cue('tegangan', 'tegangan') - LEAD,        // flag 4
    v15: cue('tegangan', 'satu', 2) - LEAD,              // "1,5 V" is stamped
    c1a: cue('arus', 'kabel') - LEAD,                    // the wire grows from the minus pole ...
    c1m: cue('arus', 'negatif'),                         // ... reaches the copper bar ...
    lampu: cue('arus', 'lampu') - LEAD,                  // ... and the bulb, which pops up
    lalu: cue('arus', 'lalu') - LEAD,                    // the wire leaves the bulb ...
    sw: cue('arus', 'kembali') - LEAD,                   // ... passes the switch ...
    positif: cue('arus', 'positif'),                     // ... and touches the plus pole: the loop is closed, light and current start
    rangkaian: cue('arus', 'rangkaian') - LEAD,          // flag 5
    cometNeg: cue('arus', 'kutub', 3) - LEAD, cometLamp: cue('arus', 'lampu', 3) - LEAD, cometPos: cue('arus', 'positif', 2) - LEAD,
    arus: cue('arus', 'arus') - LEAD,                    // flag 6
    filamen: cue('lampu', 'filamen') - LEAD, panas: cue('lampu', 'panas') - LEAD,
    suhu: cue('lampu', 'dua') - LEAD, pijar: cue('lampu', 'berpijar') - LEAD,
    sakelar: cue('buka', 'sakelar') - LEAD,              // flag 7
    buka: cue('buka', 'dibuka') - LEAD,                  // the blade swings up: no current, no light
    padam: cue('buka', 'padam') - LEAD,
    tutup: cue('tutup', 'ditutup') - LEAD,               // the blade is down: current and light again
    pelan: cue('tutup', 'pelan') - LEAD,
    dorong: cue('tutup', 'terdorong') - LEAD,            // every electron flashes at once
    nyala: cue('tutup', 'langsung') - LEAD,
    hArus: cue('hasil', 'arus') - LEAD, hRangkaian: cue('hasil', 'rangkaian') - LEAD,   // flags 6 and 5 come back
    hBaterai: cue('hasil', 'baterai') - LEAD, hKabel: cue('hasil', 'kabel') - LEAD, hLampu: cue('hasil', 'lampu') - LEAD, hCahaya: cue('hasil', 'cahaya') - LEAD,
    end: BEATS[BEATS.length - 1].t1 + 1.25,
  };
  // Physical facts the picture is drawn from (checked): copper is element 29; the common isotope Cu-63 has 29 protons
  // and 34 neutrons; its 29 electrons sit in shells of 2, 8, 18 and 1, and that single outer electron is the one a
  // copper atom gives to the wire (one free electron per atom). An alkaline cell gives 1.5 V. A tungsten filament runs
  // at about 2,500 °C. In the wire the electrons drift from the minus pole, through the bulb, to the plus pole.
  const SHELLS = [2, 8, 18, 1], PROTONS = 29, NEUTRONS = 34;

  // ---------------------------------------------------------------- the palette
  // Sand, coral and cream against teal and sage, as in the style; copper and the red wire are the subject's own colours.
  // Warm is plus (protons, coral), cool is minus (electrons, teal).
  const PAL = {
    sand: '#ecd3a0', sandDeep: '#e2c48f', grass: '#a5bf66', meadow: '#86ad5c', forest: '#5d9160', pine: '#3f7d62', leaf: '#74a857', ochre: '#e0a646',
    rock: '#a3929b', rockDark: '#857a8c', snow: '#fffbf4', trunk: '#7d5e4e',
    paper: '#fff6e4', ink: '#22303c', accent: '#e9684a',
    proton: '#ee6a4c', neutron: '#f6dfb4', electron: '#62d6d0', ring: '#fff3df',
    copper: '#c27448', copperIon: '#dc8d5a', sheath: '#d9533f', sheathCut: '#f08b6e', plasticAtom: '#fff0dc',
    battery: '#2d3c49', batteryBand: '#e0a646', metal: '#b9b0ba', metalDark: '#8f8698',
    glass: '#fff8ef', filament: '#ffe2b4', holder: '#fff1de', wood: '#e3b27a',
    skyTop: '#66a9cf', skyPale: '#f7ead9', haze: '#f8dcc0', sun: '#ffcf99', glow: '#ffc58a',
  };
  const _hsl = {};
  function tone(hex, key, amount = 1) {
    const c = new THREE.Color(hex); c.getHSL(_hsl);
    return c.setHSL(_hsl.h + (K.hash(key, 1.3) - 0.5) * 0.03 * amount, K.clamp(_hsl.s * (1 + (K.hash(key, 7.7) - 0.5) * 0.22 * amount)), K.clamp(_hsl.l * (1 + (K.hash(key, 13.1) - 0.5) * 0.15 * amount)));
  }

  // ---------------------------------------------------------------- facet tools (from the style)
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _n = new THREE.Vector3(), _m = new THREE.Vector3();
  function jitter(geo, amount, seed = 1) {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const k = Math.round(p.getX(i) * 500) * 0.731 + Math.round(p.getY(i) * 500) * 1.913 + Math.round(p.getZ(i) * 500) * 3.377 + seed * 17.17;
      p.setXYZ(i, p.getX(i) + (K.hash(k, 1) - 0.5) * 2 * amount, p.getY(i) + (K.hash(k, 2) - 0.5) * 2 * amount, p.getZ(i) + (K.hash(k, 3) - 0.5) * 2 * amount);
    }
    return geo;
  }
  function facet(src, paint) {
    const g = src.index ? src.toNonIndexed() : src, p = g.attributes.position, pos = [], col = [], nor = [], cen = [];
    for (let i = 0; i < p.count; i += 3) {
      _a.fromBufferAttribute(p, i); _b.fromBufferAttribute(p, i + 1); _c.fromBufferAttribute(p, i + 2);
      _n.subVectors(_b, _a).cross(_m.subVectors(_c, _a));
      if (_n.length() < 1e-9) continue;
      _n.normalize(); _m.copy(_a).add(_b).add(_c).divideScalar(3);
      const k = paint(_m, _n, i / 3);
      for (const v of [_a, _b, _c]) { pos.push(v.x, v.y, v.z); col.push(k.r, k.g, k.b); nor.push(_n.x, _n.y, _n.z); cen.push(_m.x, _m.y, _m.z); }
    }
    const out = new THREE.BufferGeometry();
    for (const [name, arr] of [['position', pos], ['color', col], ['normal', nor], ['aCen', cen]]) out.setAttribute(name, new THREE.Float32BufferAttribute(arr, 3));
    return out;
  }
  function merge(list) {
    const out = new THREE.BufferGeometry();
    for (const name of Object.keys(list[0].attributes)) {
      const size = list[0].attributes[name].itemSize, arr = new Float32Array(list.reduce((s, g) => s + g.attributes[name].array.length, 0));
      let o = 0; for (const g of list) { arr.set(g.attributes[name].array, o); o += g.attributes[name].array.length; }
      out.setAttribute(name, new THREE.BufferAttribute(arr, size));
    }
    return out;
  }
  // a list of triangles { v: [[x,y,z] x3], o: [time x3] (when each corner is reached), col, out: [x,y,z] (a direction
  // the face should look toward), s } -> faceted geometry that unfolds facet by facet: each triangle swings open on its
  // earliest edge at the time its centre is reached (the same aHingeA / aHingeB / aBorn the style's unfold() writes).
  function trisGeo(tris) {
    const n = tris.length, P = new Float32Array(n * 9), C = new Float32Array(n * 9), N = new Float32Array(n * 9), CEN = new Float32Array(n * 9), A = new Float32Array(n * 9), B = new Float32Array(n * 9), BT = new Float32Array(n * 3), S = new Float32Array(n * 3);
    tris.forEach((tr, f) => {
      let v = tr.v, o = tr.o;
      _a.fromArray(v[0]); _b.fromArray(v[1]); _c.fromArray(v[2]);
      _n.subVectors(_b, _a).cross(_m.subVectors(_c, _a));
      if (tr.out && _n.dot(_m.fromArray(tr.out)) < 0) { v = [v[0], v[2], v[1]]; o = [o[0], o[2], o[1]]; _b.fromArray(v[1]); _c.fromArray(v[2]); _n.subVectors(_b, _a).cross(_m.subVectors(_c, _a)); }
      _n.normalize(); _m.copy(_a).add(_b).add(_c).divideScalar(3);
      let e = 0, best = Infinity; for (let k = 0; k < 3; k++) { const x = o[k] + o[(k + 1) % 3]; if (x < best) { best = x; e = k; } }
      const born = (o[0] + o[1] + o[2]) / 3;
      for (let k = 0; k < 3; k++) {
        P.set(v[k], f * 9 + k * 3); C.set([tr.col.r, tr.col.g, tr.col.b], f * 9 + k * 3); N.set([_n.x, _n.y, _n.z], f * 9 + k * 3); CEN.set([_m.x, _m.y, _m.z], f * 9 + k * 3);
        A.set(v[(e + 1) % 3], f * 9 + k * 3); B.set(v[e], f * 9 + k * 3); BT[f * 3 + k] = born + K.hash(f, 3.1) * 0.04; S[f * 3 + k] = tr.s || 0;
      }
    });
    const g = new THREE.BufferGeometry();
    for (const [name, arr, sz] of [['position', P, 3], ['color', C, 3], ['normal', N, 3], ['aCen', CEN, 3], ['aHingeA', A, 3], ['aHingeB', B, 3], ['aBorn', BT, 1], ['aSg', S, 1]]) g.setAttribute(name, new THREE.BufferAttribute(arr, sz));
    return g;
  }

  // faceted(): the one material of the style (flat, coloured per facet, matte), with its motions: unfold, wave, tint, glow.
  const clock = { value: 0 };
  function faceted(o = {}) {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: o.roughness == null ? 0.9 : o.roughness, metalness: o.metalness || 0, side: o.unfold || o.double ? THREE.DoubleSide : THREE.FrontSide });
    const uniforms = Object.assign({ uTime: clock, uFold: { value: o.fold || 0.38 } }, o.uniforms || {});
    const patch = (sh, colour) => {
      Object.assign(sh.uniforms, uniforms);
      let head = 'uniform float uTime, uFold; attribute vec3 aCen;\n' + (o.head || ''), body = '';
      if (o.unfold) {
        head += 'attribute vec3 aHingeA, aHingeB; attribute float aBorn;\n';
        body += `float fu = clamp((uTime - aBorn) / uFold, 0.0, 1.0);
          float fopen = 1.0 - pow(1.0 - fu, 3.0) + 0.3 * sin(fu * 3.14159) * fu * fu;
          float fang = (1.0 - fopen) * 2.4;
          vec3 fax = normalize(aHingeB - aHingeA), frel = transformed - aHingeA;
          frel = frel * cos(fang) + cross(fax, frel) * sin(fang) + fax * dot(fax, frel) * (1.0 - cos(fang));
          transformed = mix(0.5 * (aHingeA + aHingeB), aHingeA + frel, smoothstep(0.0, 0.45, fu));
          if (fu <= 0.0) transformed = aHingeA;\n`;
      }
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + head).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + body);
      if (colour && o.tint) sh.vertexShader = sh.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n' + o.tint);
    };
    const id = JSON.stringify([o.unfold, o.tint, o.head, o.glow]);
    m.onBeforeCompile = (sh) => {
      patch(sh, true);
      if (o.glow) sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * ${o.glow.toFixed(3)};`);
    };
    m.customProgramCacheKey = () => 'facet' + id;
    if (o.unfold) {
      m.depth = new THREE.MeshDepthMaterial({ side: m.side });
      m.depth.onBeforeCompile = (sh) => patch(sh, false); m.depth.customProgramCacheKey = () => 'facetDepth' + id;
    }
    return m;
  }
  const mesh = (geo, mat, o = {}) => { const m = new THREE.Mesh(geo, mat); m.castShadow = o.cast !== false; m.receiveShadow = true; if (mat.depth) m.customDepthMaterial = mat.depth; return m; };
  // a glowing cut gem (electrons): lit and faceted, with its own light; instance colour scales the light for flashes
  function gemMat(color, glow) {
    const m = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: glow, flatShading: true, roughness: 0.35 });
    m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n#ifdef USE_COLOR\ntotalEmissiveRadiance *= vColor.rgb;\n#endif'); };
    m.customProgramCacheKey = () => 'gem';
    return m;
  }
  const ballGeo = (r, seed, detail = 1, paint) => facet(jitter(new THREE.IcosahedronGeometry(r, detail), r * 0.1, seed), paint || (() => new THREE.Color(1, 1, 1)));
  const gemGeo = (w, h) => { const g = new THREE.OctahedronGeometry(1, 0); g.scale(w, h, w); return facet(g, () => new THREE.Color(1, 1, 1)); };

  // ---------------------------------------------------------------- ground tools (from the style)
  function scatter([x0, z0, x1, z1], spacing, seed, root = 11) {
    const r = K.rng(seed), out = [];
    const cell = (x, z, s) => { if (s > spacing(x + s / 2, z + s / 2)) { const h = s / 2; cell(x, z, h); cell(x + h, z, h); cell(x, z + h, h); cell(x + h, z + h, h); } else out.push([x + s * r.range(0.15, 0.85), z + s * r.range(0.15, 0.85)]); };
    for (let x = x0; x < x1; x += root) for (let z = z0; z < z1; z += root) cell(x, z, root);
    return out;
  }
  function triangulate(pts) {
    const n = pts.length, P = pts.concat([[-4e3, -4e3], [4e3, -4e3], [0, 4e3]]);
    const circ = (a, b, c) => {
      const [ax, ay] = P[a], [bx, by] = P[b], [cx, cy] = P[c], d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
      const x = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d, y = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d;
      return { a, b, c, x, y, r2: (ax - x) * (ax - x) + (ay - y) * (ay - y) };
    };
    let open = [circ(n, n + 1, n + 2)]; const done = [];
    for (const i of pts.map((_, k) => k).sort((u, v) => P[u][0] - P[v][0])) {
      const [px, py] = P[i], edge = new Map(), keep = [];
      for (const t of open) {
        const dx = px - t.x, dy = py - t.y;
        if (dx > 0 && dx * dx > t.r2) { done.push(t); continue; }
        if (dx * dx + dy * dy >= t.r2) { keep.push(t); continue; }
        for (const [u, v] of [[t.a, t.b], [t.b, t.c], [t.c, t.a]]) { const k = u < v ? u * 1e6 + v : v * 1e6 + u; if (edge.has(k)) edge.delete(k); else edge.set(k, [u, v]); }
      }
      open = keep; for (const [u, v] of edge.values()) open.push(circ(u, v, i));
    }
    return done.concat(open).filter((t) => t.a < n && t.b < n && t.c < n).map((t) => [t.a, t.b, t.c]);
  }
  function upward(tris) {
    const pos = [];
    for (const [a, b, c] of tris) { const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]); pos.push(...a, ...(up < 0 ? c : b), ...(up < 0 ? b : c)); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }
  const surface = (pts, height) => upward(triangulate(pts).map((tri) => tri.map((i) => [pts[i][0], height(pts[i][0], pts[i][1]), pts[i][1]])));

  // ---------------------------------------------------------------- props from the style's kit
  function rockGeo(seed) {
    const g = jitter(new THREE.IcosahedronGeometry(0.5, 1), 0.11, seed); g.scale(1.15, 0.72, 0.9);
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < -0.12) p.setY(i, -0.12);
    return facet(g, (c, n) => tone(n.y > 0.55 ? PAL.rock : PAL.rockDark, c.x * 31 + c.y * 17 + c.z * 7 + seed));
  }
  function pineGeo(seed, slim = 1) {
    const r = K.rng(seed), parts = [];
    const trunk = new THREE.CylinderGeometry(0.04, 0.06, 0.26, 5); trunk.translate(0, 0.13, 0);
    parts.push(facet(trunk, (c) => tone(PAL.trunk, c.x * 9 + c.z * 5 + c.y)));
    [[0.33, 0.46, 0.2], [0.25, 0.42, 0.5], [0.165, 0.4, 0.78]].forEach(([rad, h, y], i) => {
      const g = jitter(new THREE.ConeGeometry(rad * slim, h, 6, 1), 0.022, seed + i);
      g.rotateZ(r.range(-0.07, 0.07)); g.rotateY(r.range(0, 6.28)); g.translate(r.range(-0.015, 0.015), y + h / 2, r.range(-0.015, 0.015));
      parts.push(facet(g, (c, n) => tone(PAL.pine, c.x * 13 + c.y * 7 + c.z * 3 + seed, 1).multiplyScalar(n.y < -0.5 ? 0.6 : 1 + i * 0.1)));
    });
    return merge(parts);
  }
  function treeGeo(seed, colour) {
    const parts = [], trunk = new THREE.CylinderGeometry(0.035, 0.055, 0.42, 5); trunk.translate(0, 0.21, 0);
    parts.push(facet(trunk, (c) => tone(PAL.trunk, c.x * 9 + c.z * 5 + c.y)));
    [[0, 0.68, 0, 0.36], [0.2, 0.52, 0.08, 0.22]].forEach(([x, y, z, rad], i) => {
      const g = jitter(new THREE.IcosahedronGeometry(rad, 1), rad * 0.16, seed + i * 3); g.scale(1, 0.92, 1); g.translate(x, y, z);
      parts.push(facet(g, (c, n) => tone(colour, c.x * 13 + c.y * 7 + c.z * 3 + seed, 1.2).multiplyScalar(0.92 + 0.14 * n.y)));
    });
    return merge(parts);
  }

  // A paper flag on a pin (from the style), planted where a stage happens. `scale` enlarges it for wide shots.
  function flag(num, word, { height = 1.25, side = 1, scale = 1 } = {}) {
    const FONT = '700 150px "Oswald"', PXH = 250, BH = 0.64, u = BH / PXH, gap = 34, pad = 50, notch = 70;
    const meas = document.createElement('canvas').getContext('2d'); meas.font = FONT; meas.letterSpacing = '7px';
    const wn = meas.measureText(String(num)).width, ww = meas.measureText(word).width, W = Math.ceil(pad + wn + gap + ww + pad + notch);
    const x0 = side > 0 ? pad : notch + pad;
    const tex = K.canvasTex(W, PXH, (ctx) => {
      ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, W, PXH);
      ctx.font = FONT; ctx.letterSpacing = '7px'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = PAL.accent; ctx.fillText(String(num), x0, PXH / 2 + 60);
      ctx.fillStyle = PAL.ink; ctx.fillText(word, x0 + wn + gap, PXH / 2 + 60);
    });
    const w = W * u, s = new THREE.Shape();
    s.moveTo(0, 0); s.lineTo(w, 0); s.lineTo(w - notch * u, BH / 2); s.lineTo(w, BH); s.lineTo(0, BH); s.closePath();
    const sg = new THREE.ShapeGeometry(s), uv = sg.attributes.uv, sp = sg.attributes.position;
    for (let i = 0; i < sp.count; i++) { const fx = sp.getX(i) / w; uv.setXY(i, side > 0 ? fx : 1 - fx, sp.getY(i) / BH); if (side < 0) sp.setX(i, -sp.getX(i)); }
    if (side < 0) sg.index.array.reverse();
    const board = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.3, roughness: 0.95, side: THREE.DoubleSide }));
    board.position.set(0, height - BH - 0.05, 0.03); board.castShadow = true; board.receiveShadow = true;
    const pg = new THREE.CylinderGeometry(0.02, 0.02, height, 5); pg.translate(0, height / 2, 0);
    const pole = new THREE.Group(), pin = mesh(facet(pg, () => new THREE.Color(PAL.ink)), faceted({ roughness: 0.6 }));
    const head = mesh(facet(new THREE.IcosahedronGeometry(0.075, 0), (c, n, i) => tone(PAL.accent, i, 0.7)), faceted({ roughness: 0.5 })); head.position.y = height + 0.04;
    pole.add(pin, head, board);
    const group = new THREE.Group(); group.add(pole); group.scale.setScalar(scale);
    // wins: [[on, off], ...]: the flag pins in at `on` and folds back into the ground at `off`
    const pop = (t, wins) => {
      let w = null; for (const x of wins) if (t > x[0]) w = x;
      group.visible = !!w && t < w[1] + 0.45; if (!group.visible) return;
      const t0 = w[0], out = K.seg(t, w[1], w[1] + 0.42, K.ease.in);
      const a = K.spring(t - t0, 2.6, 0.38) * (1 - out), b = K.spring(t - t0 - 0.14, 2.1, 0.42);
      pole.scale.set(1, Math.max(0.001, a), 1);
      board.rotation.y = side * (1 - b) * -1.9; board.scale.set(Math.max(0.001, K.seg(t, t0 + 0.12, t0 + 0.34, K.ease.out) * (1 - K.seg(t, w[1] - 0.05, w[1] + 0.2))), 1, 1);
    };
    return { group, pop };
  }

  // A paper tag: a small card that always faces the lens, pinned to the thing it names by a thin ink thread.
  // chip: a coloured disc with a sign (+, −, 0) that can pop on later, when the charge is said.
  // Its size is fixed on screen (size 1 = a card 7.5 % of the frame high) and its offset is given as if the lens were
  // 10 units away, so a tag reads the same in a close-up and in a wide shot.
  function tag(text, { size = 1, chip = null, chipColor = PAL.accent } = {}) {
    const h = 1;
    const FONT = '700 124px "Oswald"', PXH = 190, pad = 46;
    const meas = document.createElement('canvas').getContext('2d'); meas.font = FONT; meas.letterSpacing = '5px';
    const W = Math.ceil(pad * 2 + meas.measureText(text).width);
    const tex = K.canvasTex(W, PXH, (ctx) => {
      ctx.fillStyle = PAL.paper; ctx.fillRect(0, 0, W, PXH);
      ctx.font = FONT; ctx.letterSpacing = '5px'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = PAL.ink; ctx.fillText(text, pad, PXH / 2 + 46);
    });
    const w = W / PXH * h, root = new THREE.Group(), body = new THREE.Group(); root.add(body);
    const card = new THREE.Mesh(K.roundedRect(w, h, h * 0.14), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: 0.4, roughness: 0.95 }));
    body.add(card);
    let chipMesh = null;
    if (chip) {
      const ct = K.canvasTex(256, 256, (ctx) => {
        ctx.fillStyle = chipColor; ctx.beginPath(); ctx.arc(128, 128, 124, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = PAL.paper; ctx.font = '700 230px "Oswald"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(chip, 128, 128 + (chip === '0' ? 6 : -4));
      });
      chipMesh = new THREE.Mesh(new THREE.CircleGeometry(h * 0.62, 20), new THREE.MeshStandardMaterial({ map: ct, emissiveMap: ct, emissive: '#ffffff', emissiveIntensity: 0.4, roughness: 0.9, transparent: true }));
      chipMesh.position.set(w / 2 + h * 0.7, 0, 0.01); body.add(chipMesh);
    }
    const ink = new THREE.MeshStandardMaterial({ color: PAL.ink, roughness: 0.7 });
    const leader = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 5), ink), dot = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), ink);
    const up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
    return {
      parts: [root, leader, dot], w, h,
      // target, offset: world positions. t0: pop on, t1: pop off, tc: chip on
      // card: optional fixed world position for the card (then offset is ignored and the thread follows the target)
      set(t, cam, target, offset, t0, t1, tc = t0, card = null) {
        const a = K.spring(t - t0, 2.3, 0.5) * (1 - K.seg(t, t1 - 0.3, t1, K.ease.in)), on = t > t0 && t < t1;
        for (const p of [root, leader, dot]) p.visible = on;
        if (!on) return;
        const k = d.set(target[0], target[1], target[2]).distanceTo(cam.position) / 10, hk = 0.4 * size * k;
        if (card) root.position.set(card[0], card[1], card[2]); else root.position.set(target[0] + offset[0] * k, target[1] + offset[1] * k, target[2] + offset[2] * k);
        root.quaternion.copy(cam.quaternion); body.scale.setScalar(Math.max(0.001, a) * hk);
        if (chipMesh) chipMesh.scale.setScalar(Math.max(0.001, K.spring(t - tc, 2.6, 0.45)));
        if (card) d.set(card[0] - target[0], card[1] - target[1], card[2] - target[2]); else d.set(offset[0] * k, offset[1] * k, offset[2] * k);
        const len = d.length() * Math.min(1, a);
        leader.scale.set(hk * 0.022, Math.max(0.001, len), hk * 0.022); leader.quaternion.setFromUnitVectors(up, d.normalize());
        leader.position.set(target[0] + d.x * len / 2, target[1] + d.y * len / 2, target[2] + d.z * len / 2);
        dot.position.set(target[0], target[1], target[2]); dot.scale.setScalar(hk * 0.07 * Math.min(1, a * 2));
      },
    };
  }

  // A path through the circuit: points -> evenly spaced samples, each with a position and a frame
  // (T along the wire, U the wire's "up", B across it). at(s) reads it at arc length s.
  function makePath(points, { linear = false } = {}) {
    const V = points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const curve = linear ? new THREE.CurvePath() : new THREE.CatmullRomCurve3(V, false, 'centripetal');
    if (linear) for (let i = 0; i + 1 < V.length; i++) curve.add(new THREE.LineCurve3(V[i], V[i + 1]));
    const L = curve.getLength(), n = Math.max(8, Math.ceil(L / 0.04)), P = new Float32Array((n + 1) * 3), Tn = new Float32Array((n + 1) * 3), U = new Float32Array((n + 1) * 3), B = new Float32Array((n + 1) * 3);
    const t = new THREE.Vector3(), u = new THREE.Vector3(), b = new THREE.Vector3(), prevU = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i <= n; i++) {
      const p = curve.getPointAt(i / n); curve.getTangentAt(Math.min(i / n, 0.9999), t); t.normalize();
      u.set(0, 1, 0).addScaledVector(t, -t.y); if (u.lengthSq() < 0.02) u.copy(prevU).addScaledVector(t, -t.dot(prevU)); u.normalize(); prevU.copy(u);
      b.crossVectors(t, u).normalize();
      p.toArray(P, i * 3); t.toArray(Tn, i * 3); u.toArray(U, i * 3); b.toArray(B, i * 3);
    }
    const out = { L, n, P, T: Tn, U, B };
    // writes position + b * B + h * U at arc length s into `to` (an array) and returns it
    out.at = (s, b0 = 0, h0 = 0, to = [0, 0, 0]) => {
      const x = K.clamp(s / L, 0, 1) * n, i = Math.min(n - 1, Math.floor(x)), f = x - i, j = i * 3, k = j + 3;
      for (let c = 0; c < 3; c++) to[c] = P[j + c] + (P[k + c] - P[j + c]) * f + (B[j + c] + (B[k + c] - B[j + c]) * f) * b0 + (U[j + c] + (U[k + c] - U[j + c]) * f) * h0;
      return to;
    };
    out.frame = (s) => { const i = Math.round(K.clamp(s / L, 0, 1) * n) * 3; return { t: [Tn[i], Tn[i + 1], Tn[i + 2]], u: [U[i], U[i + 1], U[i + 2]], b: [B[i], B[i + 1], B[i + 2]] }; };
    return out;
  }

  registerStyle({
    id: 'low-poly-listrik',
    name: 'Low-Poly',
    family: 'Filters over 3D',
    look: 'A miniature world of flat, faceted shapes, like folded paper or cut stone: every triangle is one tone, and neighbours differ slightly, inside a short palette of sand, coral and cream against teal and sage greens.',
    motion: 'Things grow by unfolding facet by facet from one point, or pop out of the ground with a bounce; cut-gem electrons circle, hop and drift; labels are paper flags and tags.',
    light: 'One low, warm sun from the side with soft-edged shadows, a cool blue sky filling the shadow sides, peach haze in the distance; the bulb becomes the warm light of the evening.',
    materials: 'Matte paper-like facets with no texture at all; only metal, glass and the glowing filament are a little glossy. Colour comes per triangle from the palette.',
    camera: 'One continuous crane move on a long lens with tilt-shift-shallow focus: close on each stage in turn, then out to the whole circuit.',
    post: 'True depth of field and motion blur, neutral tone curve, a gentle vignette, very light grain. No filter pass.',
    explains: 'How electricity works: atoms, electrons, copper, plastic, the battery, the closed circuit, the bulb and the switch.',
    topic: 'Bagaimana listrik bekerja (untuk anak SD)',
    duration: T.end,
    BEATS, T, cue,
    fonts: ['700 150px "Oswald"', '700 124px "Oswald"'],
    render: { samples: 64, shutter: 0.4, tone: 'neutral', exposure: 1.0, bloom: 0.35, bloomThreshold: 1.25, vignette: 0.22, grain: 0.014, fov: 30, background: PAL.haze, far: 400 },

    build(S) {
      const { THREE, K, scene, camera } = S;
      const N = K.noise(11), smooth = K.smooth;

      // ------------------------------------------------------------ light, sky and haze
      const SUN = new THREE.Vector3(-0.72, 0.42, 0.55).normalize();
      K.env(S, { top: '#7db7dd', horizon: '#ffe2c4', bottom: '#b9a882', intensity: 0.55, panels: [{ pos: [SUN.x * 30, SUN.y * 30, SUN.z * 30], size: [10, 10], color: PAL.sun, power: 14, round: true }, { pos: [8, 14, 10], size: [12, 8], color: '#fff4e6', power: 1.6 }] });
      const sun = K.sun(S, { pos: [SUN.x * 50, SUN.y * 50, SUN.z * 50], target: [0, 0, 0], color: '#ffe0ba', power: 3.4, size: 18, soft: 2.4, mapSize: 4096, far: 120, normalBias: 0.03 });
      const skyL = K.skyLight(S, { color: '#a9c9ff', power: 0.85, size: 19, center: [0, 1, 0], mapSize: 2048, spread: 0.9 });
      scene.fog = new THREE.Fog(PAL.haze, 34, 150);
      const skyU = { top: { value: new THREE.Color(PAL.skyTop) }, pale: { value: new THREE.Color(PAL.skyPale) }, haze: { value: new THREE.Color(PAL.haze) }, sunC: { value: new THREE.Color(PAL.sun) }, sunDir: { value: SUN }, gain: { value: 1 } };
      const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
        vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `varying vec3 vD; uniform vec3 top, haze, pale, sunC, sunDir; uniform float gain;
          void main(){ vec3 d = normalize(vD); float s = max(dot(d, sunDir), 0.0); float y = max(d.y, 0.0);
            vec3 c = mix(mix(haze, pale, smoothstep(0.0, 0.12, y)), top, smoothstep(0.06, 0.5, y));
            c += sunC * (pow(s, 5.0) * 0.35 + pow(s, 40.0) * 0.8 + smoothstep(0.9988, 0.9992, s) * 5.0);
            gl_FragColor = vec4(c * gain, 1.0); }`,
      }));
      scene.add(sky);

      // ------------------------------------------------------------ the place: a flat sand table in a ring of meadows and hills
      const TABLE = [17.5, 14.5];
      const outside = (x, z) => { const dx = Math.max(0, Math.abs(x) - TABLE[0]), dz = Math.max(0, Math.abs(z) - TABLE[1]); return Math.hypot(dx, dz); };
      const PEAKS = [[-30, -36, 7, 13], [-8, -48, 9.5, 16], [15, -40, 8, 13], [35, -30, 6.5, 11], [-48, -14, 6, 12], [46, -8, 5.5, 10], [2, -74, 15, 26], [-38, -66, 11, 18], [40, -64, 12, 19], [-52, 18, 5, 12], [52, 20, 5, 12]];
      const peak = (x, z, p, i) => {
        const dx = x - p[0], dz = z - p[1], a = Math.atan2(dz, dx);
        const r = p[3] * (1 + 0.17 * Math.sin(a * 3 + i * 1.9) + 0.09 * Math.sin(a * 5 + i * 3.1));
        return p[2] * Math.pow(Math.max(0, 1 - Math.hypot(dx, dz) / r), 1.35);
      };
      const height = (x, z) => {
        const d = outside(x, z);
        let h = 0.025 * N.fbm(x * 0.5, z * 0.5, 0, 2) * (1 - smooth(0, 1, d));
        h += smooth(0.5, 11, d) * (1.4 + 1.6 * N.fbm(x * 0.07, z * 0.07, 2, 3)) + smooth(6, 30, d) * 2.2 * (0.5 + N.fbm(x * 0.04, z * 0.04, 4, 3));
        let m = 0; PEAKS.forEach((p, i) => { m = Math.max(m, peak(x, z, p, i)); });
        return h + m;
      };
      const gPts = scatter([-120, -130, 120, 70], (x, z) => 0.95 * (1 + outside(x, z) * 0.16), 3);
      const land = mesh(facet(surface(gPts, height), (c, n) => {
        const key = c.x * 12.9898 + c.z * 78.233 + c.y * 37.7, j = K.hash(key, 5) - 0.5, d = outside(c.x, c.z);
        let name;
        if (d < 0.6 + j * 0.8) name = K.hash(key, 2) < 0.3 ? 'sandDeep' : 'sand';
        else if (c.y > 6.5 + j * 1.5 && n.y > 0.55) name = 'snow';
        else if (n.y < 0.74 + j * 0.06 || c.y > 5.5) name = K.hash(key, 9) < 0.6 ? 'rock' : 'rockDark';
        else if (d < 2.5 + j * 1.5) name = 'grass';
        else if (c.y > 2.6 + j) name = 'forest';
        else name = N.fbm(c.x * 0.2, c.z * 0.2, 3, 2) > 0.02 ? 'meadow' : 'grass';
        return tone(PAL[name], key, name === 'snow' ? 0.35 : 1);
      }), faceted());
      scene.add(land);
      {
        // trees on the hills and rocks along the edge of the table: just the world around the experiment
        const plants = { pine: [], pine2: [], tree: [], rock: [], rock2: [] }, r = K.rng(21);
        for (let i = 0; i < 2200; i++) {
          const x = r.range(-60, 60), z = r.range(-60, 40), d = outside(x, z), y = height(x, z);
          if (d < 2.2) continue;
          const grove = N.fbm(x * 0.12, z * 0.12, 9, 2);
          if (grove > 0.08 && y < 6 && r.chance(0.5)) plants[r.chance(0.6) ? 'pine' : r.chance(0.5) ? 'pine2' : 'tree'].push([x, y - 0.03, z, r.range(1.1, 1.9), r.range(0, 6.28)]);
        }
        for (let i = 0; i < 160; i++) {
          const a = r.range(0, 6.28), x = Math.cos(a) * r.range(17, 24), z = Math.sin(a) * r.range(14.5, 20), d = outside(x, z);
          if (d > 0.3 && d < 4 && r.chance(0.5)) plants[r.chance(0.5) ? 'rock' : 'rock2'].push([x, height(x, z) - 0.05, z, r.range(0.6, 1.5), r.range(0, 6.28)]);
        }
        const geos = { pine: pineGeo(1), pine2: pineGeo(2, 0.8), tree: treeGeo(3, PAL.leaf), rock: rockGeo(5), rock2: rockGeo(6) }, mat = faceted();
        for (const k of Object.keys(geos)) {
          const m = new THREE.InstancedMesh(geos[k], mat, Math.max(1, plants[k].length)); m.count = plants[k].length; m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
          plants[k].forEach((q, i) => { K.place(m, i, [q[0], q[1], q[2]], [0, q[4], 0], q[3]); m.setColorAt(i, new THREE.Color().setScalar(0.9 + 0.2 * K.hash(q[0], q[2]))); });
          scene.add(m);
        }
      }

      // ------------------------------------------------------------ the circuit layout (world units; the table is flat at y = 0)
      // Battery on the left, lying along z, minus pole to the front. The wire runs from the minus pole along the front to
      // the bulb on the right, back along the far side through the switch, to the plus pole.
      const RB = 2.4, BL = 8.8, BAT = [-10, RB + 0.15, 0];                  // battery radius, length, centre
      const NEG = [BAT[0], BAT[1], BAT[2] + BL / 2 + 0.12], POS = [BAT[0], BAT[1], BAT[2] - BL / 2 - 0.5];
      const RC = 0.85, RCU = 0.6;                                          // wire: plastic outer radius, copper core radius
      const BULB = [10, 0, -2.2], SWITCH = [0, 0, -9.2], HINGE = [-1.6, 1.25, -9.2];
      const FIL_Y = 4.95, FIL = [[BULB[0] - 0.55, FIL_Y, BULB[2]], [BULB[0] + 0.55, FIL_Y, BULB[2]]];
      const cable1 = makePath([NEG, [-10, 2.3, 5.6], [-9.7, 1.35, 6.95], [-8.6, RC, 8.3], [-6.5, RC, 8.95], [-3.5, RC, 9.15], [-0.5, RC, 9.05], [2.5, RC, 8.75], [5.5, RC, 8.2], [8.3, RC, 7.0], [10, RC, 4.9], [10.4, RC, 2.4], [10.2, RC, 0.6], [10.05, RC, -0.75]]);
      const cable2 = makePath([[10.05, RC, -3.65], [9.9, RC, -5.6], [8.8, RC, -7.6], [6.8, RC, -8.85], [4.3, RC, -9.25], [2.05, RC, -9.2]]);
      const cable3 = makePath([[-2.05, RC, -9.2], [-4.5, RC, -9.25], [-7.2, RC, -8.65], [-9.2, RC, -7.35], [-9.9, 1.55, -6.1], [-10, 2.3, -5.35], POS]);
      const bulbPath = makePath([[10.05, RC, -0.75], [10.0, 0.9, -1.7], [9.62, 2.0, -2.2], [9.6, 3.15, -2.2], FIL[0], FIL[1], [10.4, 3.15, -2.2], [10.38, 2.0, -2.2], [10.0, 0.9, -2.7], [10.05, RC, -3.65]], { linear: true });
      const swPath = makePath([[2.05, RC, -9.2], [1.6, 0.95, -9.2], [1.6, HINGE[1], -9.2], [HINGE[0], HINGE[1], -9.2], [HINGE[0], 0.95, -9.2], [-2.05, RC, -9.2]], { linear: true });
      // the copper bar that the story starts in: a piece of the first wire, under the floating atom
      const SEG = (() => { let a = 0, b = 0; for (let s = 0; s < cable1.L; s += 0.02) { const x = cable1.at(s)[0]; if (!a && x > -4.4) a = s; if (!b && x > 2.0) b = s; } return { a, b, m: (a + b) / 2, hw: (b - a) / 2 }; })();
      // the whole loop as one line (sigma), for the electrons: wire, bulb, wire, switch, wire (then through the battery)
      const PIECES = [{ p: cable1, cable: true, lat: 1 }, { p: bulbPath, cable: false, lat: 0.12 }, { p: cable2, cable: true, lat: 1 }, { p: swPath, cable: false, lat: 0.3, blade: true }, { p: cable3, cable: true, lat: 1 }];
      let acc = 0; for (const q of PIECES) { q.s0 = acc; acc += q.p.L; q.s1 = acc; }
      const LOOP = acc, FIL_SIG = PIECES[1].s0 + bulbPath.L / 2;

      // when each stretch of wire is laid (both the copper and the plastic), as a function of where it is
      const lay = (piece, s) => {
        if (piece === 0) {
          if (s < SEG.a) return K.lerp(T.c1a, T.c1m, s / SEG.a);
          if (s > SEG.b) return K.lerp(T.c1m + 0.05, T.lampu - 0.05, (s - SEG.b) / (cable1.L - SEG.b));
          return null;                                                      // the copper bar: its own schedule
        }
        if (piece === 2) return K.lerp(T.lalu, T.sw, s / cable2.L);
        return K.lerp(T.sw + 0.1, T.positif - 0.06, s / cable3.L);
      };
      const bornCu = (piece, s) => lay(piece, s) ?? T.kabel + 0.1 + 1.3 * Math.abs(s - SEG.m) / SEG.hw;
      const bornSh = (piece, s, wrap) => { const l = lay(piece, s); return l == null ? T.bungkus + 0.05 + 0.5 * Math.abs(s - SEG.m) / SEG.hw + 0.7 * wrap : l + 0.04 + 0.05 * wrap; };

      // ------------------------------------------------------------ the wire: a cut-away cable (top half removed) so the copper inside shows
      const cableUniforms = { uComet: { value: new THREE.Vector4(-99, 0, -99, 0) } };
      const cableMat = faceted({ unfold: true, fold: 0.3, roughness: 0.75, uniforms: cableUniforms, head: 'attribute float aSg; uniform vec4 uComet;\n',
        tint: 'float cA = aSg - uComet.x, cB = aSg - uComet.z; float ck = uComet.y * exp(-cA * cA / 1.2) + uComet.w * exp(-cB * cB / 2.0); vColor.rgb = mix(vColor.rgb, vec3(1.0, 0.95, 0.82), clamp(ck, 0.0, 1.0) * 0.6);' });
      const ARC = (r, k, n) => { const th = Math.PI + (k / n) * Math.PI; return [Math.cos(th) * r, Math.sin(th) * r]; };   // half circle below the cut
      function cableGeo(pi) {
        const path = PIECES[pi].p, rings = Math.max(2, Math.round(path.L / 0.32)), tris = [], sOff = PIECES[pi].s0;
        const rows = {   // cross-section rows [b, u] and what they are
          face: { pts: [[-RCU, 0], [-RCU / 3, 0], [RCU / 3, 0], [RCU, 0]], kind: 'cu', out: 'up' },
          cuArc: { pts: Array.from({ length: 6 }, (_, k) => ARC(RCU, k, 5)), kind: 'cu', out: 'rad' },
          stripL: { pts: [[-RC, 0], [-RCU, 0]], kind: 'cut', out: 'up' },
          stripR: { pts: [[RCU, 0], [RC, 0]], kind: 'cut', out: 'up' },
          arc: { pts: Array.from({ length: 8 }, (_, k) => ARC(RC, k, 7)), kind: 'sh', out: 'rad' },
        };
        const P = (s, b, u, jit) => { const q = path.at(s, b, u); return [q[0] + jit[0], q[1] + jit[1], q[2] + jit[2]]; };
        for (const [name, row] of Object.entries(rows)) {
          for (let i = 0; i < rings; i++) for (let k = 0; k + 1 < row.pts.length; k++) {
            const s0 = (i / rings) * path.L, s1 = ((i + 1) / rings) * path.L;
            const J = (ii, kk) => { const e = ii === 0 || ii === rings, h = K.hash(ii * 7.3 + pi * 101, kk * 3.1 + (name === 'face' ? 1 : name.length)); const amt = e ? 0 : name === 'face' ? 0.012 : 0.03; return [(h - 0.5) * amt, (K.hash(ii, kk, 9) - 0.5) * amt, (K.hash(ii, kk, 4) - 0.5) * amt]; };
            const c = [[i, k], [i + 1, k], [i + 1, k + 1], [i, k + 1]].map(([ii, kk]) => ({ s: (ii / rings) * path.L, b: row.pts[kk][0], u: row.pts[kk][1], j: J(ii, name === 'face' ? kk : kk + 10) }));
            const v = c.map((q) => P(q.s, q.b, q.u, q.j));
            const wrapOf = (q) => (row.kind === 'sh' ? Math.abs(Math.abs(Math.atan2(q.u, q.b)) - Math.PI / 2) / (Math.PI / 2) : row.kind === 'cut' ? 1.05 : 0);
            const born = (q) => (row.kind === 'cu' ? bornCu(pi, q.s) : bornSh(pi, q.s, wrapOf(q)));
            const sm = (s0 + s1) / 2, fr = path.frame(sm), mid = path.at(sm);
            const outDir = (vv) => row.out === 'up' ? fr.u : [vv[0] - mid[0], vv[1] - mid[1], vv[2] - mid[2]];
            const kindCol = row.kind === 'cu' ? (name === 'face' ? PAL.copper : PAL.copperIon) : row.kind === 'cut' ? PAL.sheathCut : PAL.sheath;
            for (const [x, y, z] of [[0, 1, 2], [0, 2, 3]]) {
              const vv = [v[x], v[y], v[z]], cen = [(vv[0][0] + vv[1][0] + vv[2][0]) / 3, (vv[0][1] + vv[1][1] + vv[2][1]) / 3, (vv[0][2] + vv[1][2] + vv[2][2]) / 3];
              const shade = row.kind === 'sh' ? 0.86 + 0.14 * Math.min(1, (cen[1] - mid[1] + RC) / RC) : 1;
              tris.push({ v: vv, o: [born(c[x]), born(c[y]), born(c[z])], col: tone(kindCol, cen[0] * 13.1 + cen[2] * 7.7 + cen[1] * 3.3 + pi, name === 'face' ? 0.8 : 1.1).multiplyScalar(shade), out: outDir(cen), s: sOff + sm });
            }
          }
        }
        return trisGeo(tris);
      }
      const cables = [0, 2, 4].map((pi) => { const m = mesh(cableGeo(pi), cableMat); scene.add(m); return m; });
      // end caps: the cut end of the wire (copper half-disc and plastic half-ring)
      function capGeo(pi, s, sign, part) {
        const path = PIECES[pi].p, c = path.at(s), fr = path.frame(s), tris = [], out = fr.t.map((x) => x * sign);
        const P = (b, u) => path.at(s, b, u);
        if (part === 'cu') for (let k = 0; k < 7; k++) { const a = ARC(RCU, k, 7), b = ARC(RCU, k + 1, 7); tris.push({ v: [c, P(a[0], a[1]), P(b[0], b[1])], o: [0, 0, 0], col: tone(PAL.copperIon, k * 3.3 + s), out }); }
        else for (let k = 0; k < 7; k++) { const a = ARC(RCU, k, 7), b = ARC(RCU, k + 1, 7), A = ARC(RC, k, 7), B = ARC(RC, k + 1, 7); tris.push({ v: [P(a[0], a[1]), P(A[0], A[1]), P(B[0], B[1])], o: [0, 0, 0], col: tone(PAL.sheathCut, k * 5.1 + s), out }, { v: [P(a[0], a[1]), P(B[0], B[1]), P(b[0], b[1])], o: [0, 0, 0], col: tone(PAL.sheathCut, k * 5.7 + s), out }); }
        return trisGeo(tris);
      }
      const capMat = faceted({ roughness: 0.8 });
      const CAPS = [];
      const addCap = (pi, s, sign, on, off) => ['cu', 'sh'].forEach((part) => { const m = mesh(capGeo(pi, s, sign, part), capMat); scene.add(m); CAPS.push({ m, on: part === 'cu' ? on[0] : on[1], off }); });
      addCap(0, SEG.a, -1, [T.kabel + 1.4, T.bungkus + 1.0], T.c1m);
      addCap(0, SEG.b, 1, [T.kabel + 1.4, T.bungkus + 1.0], T.c1m + 0.05);
      addCap(0, 0.02, -1, [T.c1a + 0.05, T.c1a + 0.08], 1e9);
      addCap(2, cable2.L - 0.02, 1, [T.sw, T.sw + 0.03], 1e9);
      addCap(4, 0.02, -1, [T.sw + 0.12, T.sw + 0.15], 1e9);
      addCap(4, cable3.L - 0.02, 1, [T.positif - 0.05, T.positif - 0.02], 1e9);

      // ------------------------------------------------------------ copper atoms on the cut face, one free electron each
      // rows every 0.24 along the wire, 5 and 6 across in turn (a packed lattice); the same rows run on through the bulb
      // and the switch, where the electrons squeeze into a single file.
      const A_ROW = 0.24, COLS = [[-0.4, -0.2, 0, 0.2, 0.4], [-0.5, -0.3, -0.1, 0.1, 0.3, 0.5]];
      const ION = [], EL = [];
      PIECES.forEach((q, pi) => {
        const rows = Math.floor(q.p.L / A_ROW);
        for (let r = 0; r < rows; r++) {
          const s = (r + 0.5) * (q.p.L / rows);
          COLS[r % 2].forEach((b, ci) => {
            const e = { pi, s, sig: q.s0 + s, b, ci, ion: -1 };
            if (q.cable) {
              let born = bornCu(pi, s) + 0.18;
              e.ion = ION.length; ION.push({ pi, s, b, born, p: q.p.at(s, b, 0.035) });
            }
            EL.push(e);
          });
        }
      });
      // the copper bar fills in as a wave from the atom's own place in it; the big atom will shrink into that slot
      let HERO_SLOT = 0; { let best = 1e9; ION.forEach((o, i) => { if (o.pi === 0) { const d = Math.abs(o.s - SEG.m) + Math.abs(o.b) * 2; if (d < best) { best = d; HERO_SLOT = i; } } }); }
      const slotP = ION[HERO_SLOT].p;
      ION.forEach((o, i) => { if (o.pi === 0 && o.s >= SEG.a && o.s <= SEG.b) o.born = i === HERO_SLOT ? T.pindah + 1.5 : T.kabel + 0.7 + 1.5 * Math.min(1, Math.hypot(o.p[0] - slotP[0], o.p[2] - slotP[2]) / (SEG.hw + 0.2)); });
      EL.forEach((e, i) => {
        const inSeg = e.pi === 0 && e.s >= SEG.a && e.s <= SEG.b;
        e.born = e.ion >= 0 ? ION[e.ion].born + 0.12 : e.pi === 1 ? T.lampu + 0.3 : T.sw + 0.2;
        e.rel = inSeg ? T.lepas + 0.35 + 1.0 * K.hash(i, 2) : e.born;            // copper atoms let their outer electron go
        e.ph = K.hash(i, 5) * 6.28; e.per = 0.5 + 0.45 * K.hash(i, 6);
        e.segOnly = inSeg;
      });
      const HERO_E = EL.findIndex((e) => e.ion === HERO_SLOT);
      EL[HERO_E].born = EL[HERO_E].rel = T.lepas;          // this one is the big atom's outer electron: it arrives by flying down
      const ionMesh = new THREE.InstancedMesh(ballGeo(0.085, 3, 0, (c, n) => tone(PAL.copperIon, c.x * 40 + c.y * 9 + c.z * 13, 1.2).multiplyScalar(0.9 + 0.2 * n.y)), faceted({ roughness: 0.6 }), ION.length);
      ionMesh.frustumCulled = false; ionMesh.receiveShadow = true; scene.add(ionMesh);
      ION.forEach((o, i) => ionMesh.setColorAt(i, new THREE.Color().setScalar(0.92 + 0.16 * K.hash(i, 8))));
      const eGeo = gemGeo(0.055, 0.08), eMat = gemMat(PAL.electron, 1.9);
      const elMesh = new THREE.InstancedMesh(eGeo, eMat, EL.length); elMesh.frustumCulled = false; scene.add(elMesh);
      EL.forEach((e, i) => elMesh.setColorAt(i, new THREE.Color(1, 1, 1)));
      // plastic: its own atoms on the cut plastic, each holding its electron tight
      const PL = [];
      [0, 2, 4].forEach((pi) => { const q = PIECES[pi]; for (let s = 0.13; s < q.p.L - 0.1; s += 0.26) for (const side of [-1, 1]) PL.push({ pi, s, b: side * (RCU + RC) / 2, born: bornSh(pi, s, 1.05) + 0.25, ph: K.hash(s, side) * 6.28 }); });
      const plMesh = new THREE.InstancedMesh(ballGeo(0.06, 4, 0, (c, n) => tone(PAL.plasticAtom, c.x * 30 + c.z * 17, 0.6)), faceted({ roughness: 0.8 }), PL.length);
      const plEMesh = new THREE.InstancedMesh(gemGeo(0.035, 0.05), eMat, PL.length);
      for (const m of [plMesh, plEMesh]) { m.frustumCulled = false; scene.add(m); }
      PL.forEach((q, i) => { plEMesh.setColorAt(i, new THREE.Color(0.8, 0.8, 0.8)); q.p = PIECES[q.pi].p.at(q.s, q.b, 0.03); q.fr = PIECES[q.pi].p.frame(q.s); });

      // ------------------------------------------------------------ the copper atom: Cu-63, 29 protons + 34 neutrons, electrons 2, 8, 18, 1
      const ATOM = [-1.2, 3.35, 9.05];
      const hero = new THREE.Group(), tilt = new THREE.Group(); hero.add(tilt); scene.add(hero);
      tilt.rotation.set(-0.38, 0.2, 0.06);
      // the atom's pose at time t: it floats and turns slowly, then (from 'berpindah') shrinks into its slot in the copper
      const heroPose = (t) => {
        const sh = K.seg(t, T.pindah - 0.2, T.pindah + 1.6, K.ease.inOut);
        hero.position.set(K.lerp(ATOM[0], slotP[0], sh), K.lerp(ATOM[1], slotP[1] + 0.05, sh) + 0.04 * Math.sin(t * 0.8) * (1 - sh), K.lerp(ATOM[2], slotP[2], sh));
        hero.scale.setScalar(K.lerp(1, 0.05, sh)); tilt.rotation.z = 0.06 + 0.05 * t;
        hero.updateMatrixWorld(true);
        return sh;
      };
      const NUC = (() => {   // pack 63 balls into a round nucleus (seeded relaxation)
        const r = K.rng(29), n = PROTONS + NEUTRONS, rb = 0.082, P = [];
        for (let i = 0; i < n; i++) { const v = new THREE.Vector3(r.gauss(), r.gauss(), r.gauss()).normalize().multiplyScalar(Math.cbrt(r()) * 0.3); P.push(v); }
        for (let it = 0; it < 120; it++) {
          for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const d = _a.subVectors(P[i], P[j]), l = d.length(); if (l < rb * 1.95) { d.multiplyScalar((rb * 1.95 - l) / Math.max(l, 1e-4) * 0.5); P[i].add(d); P[j].sub(d); } }
          for (const p of P) p.multiplyScalar(0.985);
        }
        const order = P.map((_, i) => i).sort((a, b) => K.hash(a, 77) - K.hash(b, 77));
        return { rb, P, isProton: P.map((_, i) => order.indexOf(i) < PROTONS), R: Math.max(...P.map((p) => p.length())) + rb };
      })();
      const nucMats = { p: faceted({ roughness: 0.7, glow: 0.04 }), n: faceted({ roughness: 0.8, glow: 0.04 }) };
      const protons = mesh(merge(NUC.P.map((p, i) => NUC.isProton[i] ? (() => { const g = ballGeo(NUC.rb, i, 1, (c, n) => tone(PAL.proton, c.x * 90 + c.y * 41 + c.z * 13 + i, 1.1).multiplyScalar(0.9 + 0.15 * n.y)); g.translate(p.x, p.y, p.z); return g; })() : null).filter(Boolean)), nucMats.p);
      const neutrons = mesh(merge(NUC.P.map((p, i) => !NUC.isProton[i] ? (() => { const g = ballGeo(NUC.rb, i + 100, 1, (c, n) => tone(PAL.neutron, c.x * 90 + c.y * 41 + c.z * 13 + i, 0.8).multiplyScalar(0.92 + 0.12 * n.y)); g.translate(p.x, p.y, p.z); return g; })() : null).filter(Boolean)), nucMats.n);
      tilt.add(protons, neutrons);
      const SHELL_R = [0.72, 1.06, 1.46, 1.92], SHELL_W = [1.5, 1.0, 0.68, 0.48];
      const rings = SHELL_R.map((r, i) => { const m = mesh(facet(new THREE.TorusGeometry(r, 0.014, 4, 72), (c) => tone(PAL.ring, c.x * 50 + c.y * 30 + i, 0.4)), faceted({ roughness: 0.8, glow: 0.25 }), { cast: true }); tilt.add(m); return m; });
      const HE = []; SHELLS.forEach((n, sh) => { for (let k = 0; k < n; k++) HE.push({ sh, a0: (k / n) * Math.PI * 2 + sh * 0.7 }); });
      const heMesh = new THREE.InstancedMesh(gemGeo(0.075, 0.11), eMat, HE.length); heMesh.frustumCulled = false; tilt.add(heMesh);
      HE.forEach((e, i) => heMesh.setColorAt(i, new THREE.Color(1, 1, 1)));
      const OUTER = HE.length - 1;
      const grow = (sh, t) => (sh < 0 ? Math.max(0.001, K.spring(t - T.muncul, 2.0, 0.5)) : Math.max(0.001, K.spring(t - T.muncul - 0.55 - 0.38 * sh, 1.7, 0.6)));
      const heLocal = (i, t, out = [0, 0, 0]) => { const e = HE[i], r = grow(e.sh, t) * SHELL_R[e.sh] * (e.sh === 3 ? 1 + 0.06 * Math.sin((t - T.lemah) * 9) * K.seg(t, T.lemah, T.lemah + 0.3) * (1 - K.seg(t, T.lepas - 0.2, T.lepas)) : 1), a = e.a0 + SHELL_W[e.sh] * t; out[0] = Math.cos(a) * r; out[1] = Math.sin(a) * r; out[2] = 0; return out; };
      // where the outer electron is when it breaks away (the atom does not move before then)
      heroPose(T.lepas);
      const OUT_AT = tilt.localToWorld(new THREE.Vector3(...heLocal(OUTER, T.lepas))).toArray();
      // pulses from every electron of the first two shells and the outer one to the nucleus: attraction
      const PULL = HE.map((e, i) => i).filter((i) => HE[i].sh < 2 || i === OUTER), PULL_N = 5;
      const pullMesh = new THREE.InstancedMesh(gemGeo(0.025, 0.025), gemMat('#fff0d8', 1.4), PULL.length * PULL_N); pullMesh.frustumCulled = false; tilt.add(pullMesh);
      for (let i = 0; i < PULL.length * PULL_N; i++) pullMesh.setColorAt(i, new THREE.Color(1, 1, 1));

      // ------------------------------------------------------------ the battery: a 1.5 V cell lying on two blocks, minus pole to the front
      const battery = new THREE.Group(); battery.position.set(BAT[0], 0, BAT[2]); scene.add(battery);
      const batBody = new THREE.Group(); batBody.position.y = BAT[1]; battery.add(batBody);
      {
        const parts = [];
        const body = new THREE.CylinderGeometry(RB, RB, BL, 14, 6); body.rotateX(Math.PI / 2);
        parts.push(facet(body, (c, n) => tone(c.z < -BL / 2 + 2.0 ? PAL.batteryBand : PAL.battery, Math.round(c.z * 3) * 7.1 + Math.atan2(c.y, c.x) * 5, 0.6).multiplyScalar(Math.abs(n.z) > 0.9 ? 0.85 : 1)));
        const capN = new THREE.CylinderGeometry(RB * 0.66, RB * 0.66, 0.12, 14); capN.rotateX(Math.PI / 2); capN.translate(0, 0, BL / 2 + 0.06);
        const capP = new THREE.CylinderGeometry(RB * 0.58, RB * 0.58, 0.12, 14); capP.rotateX(Math.PI / 2); capP.translate(0, 0, -BL / 2 - 0.06);
        const nub = new THREE.CylinderGeometry(0.62, 0.66, 0.36, 10); nub.rotateX(Math.PI / 2); nub.translate(0, 0, -BL / 2 - 0.3);
        for (const [g, k] of [[capN, 1], [capP, 2], [nub, 3]]) parts.push(facet(g, (c, n) => tone(Math.abs(n.z) > 0.9 ? PAL.metal : PAL.metalDark, c.x * 17 + c.y * 9 + k, 0.8)));
        const bm = mesh(merge(parts), faceted({ roughness: 0.45, metalness: 0.15 })); batBody.add(bm);
        for (const z of [-2.6, 2.6]) { const g = jitter(new THREE.BoxGeometry(3.6, 0.9, 1.1, 2, 1, 1), 0.04, z); g.translate(0, 0.3, z); battery.add(mesh(facet(g, (c, n) => tone(PAL.wood, c.x * 11 + c.z * 3, 1).multiplyScalar(n.y > 0.5 ? 1.05 : 0.9)), faceted())); }
      }
      // printing on the facet that faces the table: the signs at each end, and "1,5 V" (stamped when it is said)
      const APO = RB * Math.cos(Math.PI / 14) + 0.012;
      const print = (txt, w, h, color, em) => { const tx = K.canvasTex(1024, Math.round(1024 * h / w), (ctx, W, H) => { ctx.fillStyle = color; ctx.font = `700 ${Math.round(H * em)}px "Oswald"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, W / 2, H / 2 + H * 0.04); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.8, emissiveMap: tx, emissive: '#ffffff', emissiveIntensity: 0.15 })); m.rotation.y = Math.PI / 2; m.position.x = APO; return m; };
      const signN = print('−', 1.0, 1.0, PAL.paper, 0.75); signN.position.z = BL / 2 - 0.85; batBody.add(signN);
      const signP = print('+', 1.0, 1.0, PAL.ink, 0.75); signP.position.z = -BL / 2 + 0.95; batBody.add(signP);
      const v15 = print('1,5 V', 3.4, 1.0, PAL.paper, 0.8); v15.position.z = 0.25; batBody.add(v15);
      // electrons gathered on the minus pole by the battery's chemistry
      const PILE = Array.from({ length: 40 }, (_, i) => { const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 40) * RB * 0.6; return { x: Math.cos(a) * r, y: Math.sin(a) * r, t0: T.kumpul + i * 0.045, ph: K.hash(i, 3) * 6.28 }; });
      const pileMesh = new THREE.InstancedMesh(eGeo, eMat, PILE.length); pileMesh.frustumCulled = false; scene.add(pileMesh);
      PILE.forEach((q, i) => pileMesh.setColorAt(i, new THREE.Color(1, 1, 1)));

      // ------------------------------------------------------------ the bulb: holder, screw base, glass, two support wires and the coiled filament
      const bulb = new THREE.Group(); bulb.position.set(BULB[0], 0, BULB[2]); scene.add(bulb);
      {
        const parts = [];
        const hold = jitter(new THREE.BoxGeometry(2.8, 1.8, 2.8, 2, 1, 2), 0.04, 9); hold.translate(0, 0.9, 0);
        parts.push(facet(hold, (c, n) => tone(PAL.holder, c.x * 19 + c.z * 7 + c.y, 0.8).multiplyScalar(n.y > 0.5 ? 1.03 : 0.94)));
        for (let k = 0; k < 5; k++) { const g = new THREE.CylinderGeometry(k % 2 ? 0.7 : 0.77, k % 2 ? 0.77 : 0.7, 0.27, 12); g.translate(0, 1.93 + k * 0.26, 0); parts.push(facet(g, (c, n) => tone(PAL.metal, c.x * 23 + c.z * 9 + k, 0.7).multiplyScalar(0.9 + 0.12 * n.y))); }
        for (const x of [-0.4, 0.4]) { const g = new THREE.CylinderGeometry(0.028, 0.028, 1.8, 4); g.translate(0, 0.9, 0); g.rotateZ(x > 0 ? -0.085 : 0.085); g.translate(x, 3.1, 0); parts.push(facet(g, () => new THREE.Color(PAL.metalDark))); }
        const stem = new THREE.ConeGeometry(0.22, 1.1, 6); stem.translate(0, 3.6, 0); parts.push(facet(stem, (c) => tone('#f3efe6', c.x * 40 + c.z * 13, 0.4)));
        bulb.add(mesh(merge(parts), faceted({ roughness: 0.55, metalness: 0.1 })));
      }
      const coil = new THREE.CatmullRomCurve3(Array.from({ length: 121 }, (_, i) => { const u = i / 120, a = u * Math.PI * 2 * 11; return new THREE.Vector3(-0.55 + 1.1 * u, FIL_Y + Math.sin(a) * 0.085, Math.cos(a) * 0.085); }));
      const filMat = new THREE.MeshStandardMaterial({ color: '#8c7f73', emissive: PAL.filament, emissiveIntensity: 0, roughness: 0.4, flatShading: true });
      const filament = new THREE.Mesh(new THREE.TubeGeometry(coil, 240, 0.024, 4, false), filMat); bulb.add(filament);
      const glassProfile = [[0.62, 0], [0.68, 0.4], [0.95, 0.95], [1.55, 1.5], [1.93, 2.05], [1.97, 2.55], [1.74, 3.2], [1.16, 3.72], [0.5, 3.98], [0.001, 4.05]].map(([r, y]) => new THREE.Vector2(r, y + 3.12));
      // glass: unlit (the lamp inside would burn a lit surface white), its facets shaded once from the sun
      const glassGeo = facet(new THREE.LatheGeometry(glassProfile, 12), (c, n, i) => tone(PAL.glass, i * 1.7, 0.5).multiplyScalar(0.78 + 0.35 * Math.abs(n.x * SUN.x + n.y * SUN.y + n.z * SUN.z)));
      const glassMat = (side) => new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.16, depthWrite: false, side });
      const glassBack = new THREE.Mesh(glassGeo, glassMat(THREE.BackSide)), glassFront = new THREE.Mesh(glassGeo, glassMat(THREE.FrontSide));
      glassBack.renderOrder = 1; glassFront.renderOrder = 2; bulb.add(glassBack, glassFront);
      const lampLight = new THREE.PointLight(PAL.glow, 0, 0, 2); lampLight.position.set(BULB[0], FIL_Y, BULB[2]); scene.add(lampLight);

      // ------------------------------------------------------------ the knife switch: a wooden base, a hinge post, a clip post and a blade with a red handle
      const sw = new THREE.Group(); sw.position.set(SWITCH[0], 0, SWITCH[2]); scene.add(sw);
      {
        const parts = [];
        const base = jitter(new THREE.BoxGeometry(5.0, 0.5, 2.3, 3, 1, 2), 0.03, 4); base.translate(0, 0.25, 0);
        parts.push(facet(base, (c, n) => tone(PAL.wood, c.x * 9 + c.z * 13 + c.y, 1).multiplyScalar(n.y > 0.5 ? 1.04 : 0.9)));
        for (const x of [HINGE[0], -HINGE[0]]) for (const dz of [-0.13, 0.13]) { const g = new THREE.BoxGeometry(0.42, 1.05, 0.07); g.translate(x, 0.5 + 0.52, dz); parts.push(facet(g, (c, n) => tone(PAL.metal, c.x * 7 + c.y * 31 + dz * 10, 0.8).multiplyScalar(0.92 + 0.1 * n.y))); }
        for (const x of [HINGE[0] - 0.5, -HINGE[0] + 0.5]) { const g = new THREE.CylinderGeometry(0.16, 0.18, 0.2, 6); g.translate(x, 0.6, 0.75); parts.push(facet(g, (c) => tone(PAL.metalDark, c.x * 11, 0.5))); }
        sw.add(mesh(merge(parts), faceted({ roughness: 0.55, metalness: 0.1 })));
      }
      const blade = new THREE.Group(); blade.position.set(HINGE[0] - SWITCH[0], HINGE[1], 0); sw.add(blade);
      {
        const parts = [];
        const bar = new THREE.BoxGeometry(3.75, 0.36, 0.12); bar.translate(3.75 / 2, 0, 0); parts.push(facet(bar, (c, n) => tone(PAL.metal, c.x * 5 + n.y * 3, 0.7).multiplyScalar(n.y > 0.5 ? 1.08 : 0.95)));
        const pin = new THREE.CylinderGeometry(0.09, 0.09, 0.5, 6); pin.rotateX(Math.PI / 2); parts.push(facet(pin, () => new THREE.Color(PAL.metalDark)));
        const handle = jitter(new THREE.CylinderGeometry(0.2, 0.24, 0.9, 7), 0.015, 3); handle.translate(3.75, 0.62, 0); parts.push(facet(handle, (c, n) => tone(PAL.accent, c.y * 19 + c.x * 7, 0.8).multiplyScalar(0.9 + 0.12 * n.y)));
        const knob = new THREE.IcosahedronGeometry(0.27, 0); knob.translate(3.75, 1.12, 0); parts.push(facet(knob, (c) => tone(PAL.ink, c.x * 33 + c.y * 5, 0.5)));
        blade.add(mesh(merge(parts), faceted({ roughness: 0.5, metalness: 0.12 })));
      }
      const OPEN = 1.05;
      const bladeAngle = (t) => OPEN * K.seg(t, T.buka, T.buka + 0.42, K.ease.outBack) * (1 - K.seg(t, T.tutup - 0.32, T.tutup, K.ease.in));

      // ------------------------------------------------------------ the flags and tags (labels in the world)
      const FLAGS = [
        { n: 1, w: 'ATOM', at: [-5.2, 6.7], t: T.atom, off: T.bungkus - 0.3, side: -1, height: 1.9, scale: 1.5 },
        { n: 2, w: 'KONDUKTOR', at: [1.0, 6.4], t: T.konduktor, off: BEAT.isolator.t1 + 0.5, height: 1.55, scale: 1.4 },
        { n: 3, w: 'ISOLATOR', at: [4.7, 6.5], t: T.isolator, off: BEAT.isolator.t1 + 0.7, height: 1.45, scale: 1.4 },
        { n: 4, w: 'TEGANGAN', at: [-12.9, 6.0], t: T.tegangan, off: T.v15 - 1.1, height: 1.7, scale: 1.25, face: 58, side: -1 },
        { n: 5, w: 'RANGKAIAN TERTUTUP', at: [-4.6, -2.6], t: T.rangkaian, off: T.arus - 0.4, back: T.hRangkaian, height: 1.5, scale: 2.3 },
        { n: 6, w: 'ARUS LISTRIK', at: [4.6, 3.4], t: T.arus, off: T.filamen - 1.8, back: T.hArus, height: 1.5, scale: 2.0 },
        { n: 7, w: 'SAKELAR', at: [-4.6, -6.4], t: T.sakelar, off: T.pelan - 1.8, height: 1.6, scale: 1.4, side: -1 },
      ].map((f) => { f.wins = [[f.t, f.off]].concat(f.back ? [[f.back, 1e9]] : []); const o = flag(f.n, f.w, f); o.group.position.set(f.at[0], height(f.at[0], f.at[1]) - 0.02, f.at[1]); o.group.rotation.y = (f.face || 0) * Math.PI / 180; scene.add(o.group); return Object.assign(o, f); });
      const TAGS = {
        inti: tag('INTI'), proton: tag('PROTON', { chip: '+', chipColor: PAL.proton }), neutron: tag('NEUTRON', { chip: '0', chipColor: '#c9a46a' }),
        elektron: tag('ELEKTRON', { chip: '−', chipColor: '#2fa9a4' }), tarik: tag('TARIK-MENARIK'),
        tembaga: tag('TEMBAGA'), plastik: tag('PLASTIK'),
        neg: tag('KUTUB NEGATIF', { chip: '−', chipColor: '#2fa9a4' }), pos: tag('KUTUB POSITIF', { chip: '+', chipColor: PAL.proton }),
        filamen: tag('FILAMEN'), suhu: tag('> 2.000 °C', { size: 1.1 }),
        terbuka: tag('TERBUKA', { size: 1.1 }), tertutup: tag('TERTUTUP', { size: 1.1 }),
        rBaterai: tag('BATERAI', { size: 1.1 }), rKabel: tag('KABEL', { size: 1.1 }), rLampu: tag('LAMPU', { size: 1.1 }),
      };
      for (const k of Object.keys(TAGS)) scene.add(...TAGS[k].parts);

      // ------------------------------------------------------------ time functions shared by picture and light
      // the electrons' drift: zero until the loop closes, a slow steady walk while it is closed, nothing while it is open
      const V = 0.42, TAU = 0.1;
      const D = (t) => { let d = 0; for (const [a, b] of [[T.positif, T.buka], [T.tutup, 1e9]]) { const x = K.clamp(t, a, b) - a; if (x > 0) d += V * (x - TAU * (1 - Math.exp(-x / TAU))); } return d; };
      const flowing = (t) => (t > T.positif && t < T.buka) || t > T.tutup;
      const lampLevel = (t) => {
        const on = K.seg(t, T.positif, T.positif + 0.12) * (1 - K.seg(t, T.buka, T.buka + 0.18)) + K.seg(t, T.tutup, T.tutup + 0.12);
        const swell = 0.35 * Math.exp(-Math.max(0, t - T.pijar) * 1.4) * (t > T.pijar ? 1 : 0) + 0.3 * Math.exp(-Math.max(0, t - T.nyala) * 2) * (t > T.nyala ? 1 : 0) + 0.25 * K.seg(t, T.hLampu, T.hLampu + 0.6) * (1 - 0.5 * K.seg(t, T.hLampu + 0.6, T.hLampu + 2.5));
        return on * (1 + swell);
      };
      const dusk = (t) => K.seg(t, T.c1a - 1, T.positif + 1.5, K.ease.inOut);

      // ------------------------------------------------------------ camera: one continuous crane move
      // A key is [time, aim, yaw, pitch, distance]: yaw 0 looks from the front (+z), 90 from the right (+x); pitch in
      // degrees above the aim. Aim, angles and log-distance are splined together, so moves arc around what they frame.
      const rig = (keys) => {
        keys.forEach((k, i) => { if (i && !(k[0] > keys[i - 1][0])) throw new Error('camera keys out of order at ' + i + ': ' + k[0]); });
        const f = K.path(keys.map(([t, a, yaw, pit, d]) => [t, [a[0], a[1], a[2], yaw, pit, Math.log(d)]])), D2R = Math.PI / 180;
        return (t) => { const v = f(t), y = v[3] * D2R, p = v[4] * D2R, d = Math.exp(v[5]); return { aim: [v[0], v[1], v[2]], pos: [v[0] + Math.sin(y) * Math.cos(p) * d, v[1] + Math.sin(p) * d, v[2] + Math.cos(y) * Math.cos(p) * d] }; };
      };
      const WIDE = [0, 0.4, -0.6];
      const cam = rig([
        // atom: the table and the hills, then in to the atom as it grows out of a speck; flag 1 on the left
        [0, [-1.4, 2.0, 5.5], 10, 15, 27], [T.muncul, [-1.3, 2.7, 7.6], 6, 13, 17], [T.atom + 0.6, [-2.7, 2.9, 8.5], 1, 10, 12.5], [BEAT.atom.t1, [-2.4, 3.0, 8.6], -3, 10, 11.6],
        // inside the atom
        [T.inti - 0.4, [-1.25, 3.3, 9.05], 2, 8, 8.4], [T.elektron, [-1.2, 3.3, 9.05], -4, 10, 8.0], [T.tarik, [-1.2, 3.25, 9.05], 3, 8, 8.6], [T.isiEnd, [-1.2, 3.2, 9.0], 6, 9, 9.0],
        // copper: the bar unfolds under the atom; the outer electron leaves; the atom shrinks into the copper; flag 2
        [T.kabel + 0.3, [-1.2, 2.3, 9.0], 9, 17, 12.5], [T.tembaga + 0.5, [-1.2, 2.1, 9.0], 11, 19, 12.6], [T.luar - 0.4, [-1.2, 3.0, 9.0], 7, 13, 8.8],
        [T.lepas, [-1.1, 2.1, 9.0], 9, 21, 9.4], [T.pindah + 1.8, [-0.9, 0.9, 9.0], 14, 33, 7.6], [T.konduktor, [-0.4, 1.1, 8.3], 15, 23, 11.6], [BEAT.konduktor.t1, [-0.3, 1.0, 8.4], 18, 22, 11.2],
        // plastic: it wraps the copper; close on the cut plastic; flag 3
        [T.bungkus, [-0.6, 0.8, 9.0], 28, 17, 9.6], [T.plastik + 0.6, [0.2, 0.85, 9.2], 26, 24, 7.4], [T.kuat - 0.3, [0.3, 0.8, 9.7], 22, 34, 4.6], [T.alir + 0.3, [0.1, 0.8, 9.7], 17, 33, 4.4],
        [T.isolator - 0.3, [2.6, 1.0, 8.0], 22, 22, 10.6], [BEAT.isolator.t1, [1.2, 0.95, 8.5], 14, 20, 10.6],
        // the battery: low along the copper (electrons wander), then up and over to the battery; flag 4; 1,5 V
        [T.acak - 0.8, [-2.2, 0.85, 9.0], 58, 14, 7.4], [T.acak + 2.6, [-2.6, 0.85, 9.0], 64, 15, 7.2], [T.baterai - 2.2, [-3.3, 0.9, 8.7], 60, 16, 7.9], [T.baterai + 0.3, [-7.0, 2.0, 4.9], 36, 21, 15.5],
        [T.kumpul + 0.2, [-9.4, 2.5, 4.4], 40, 18, 11.5], [T.kutubNeg + 0.8, [-9.5, 2.5, 4.4], 36, 17, 10.6], [T.tegangan, [-9.9, 2.4, 4.3], 48, 16, 14.2],
        [T.v15 - 0.9, [-8.0, 2.4, 0.0], 87, 12, 13.0], [BEAT.tegangan.t1 + 0.3, [-8.0, 2.4, -0.1], 84, 13, 13.4],
        // the circuit: up and out to the whole table as the wire runs round; flag 5; the run minus -> bulb -> plus; flag 6
        [T.c1a, [-5.0, 1.4, 2.2], 48, 30, 21], [T.lampu, [0.2, 0.5, 0.2], 14, 42, 36], [T.positif, WIDE, 8, 46, 37], [T.rangkaian + 0.6, WIDE, 2, 48, 37.5],
        [T.cometPos, WIDE, -4, 46, 37], [T.arus + 0.2, [3.6, 0.9, 5.6], 14, 31, 16.5], [BEAT.arus.t1, [3.8, 0.9, 5.4], 18, 30, 16],
        // the bulb and its filament
        [T.filamen - 1.6, [10, 3.7, -2.2], 34, 14, 14.5], [T.filamen + 0.4, [10, 4.8, -2.2], 30, 11, 7.6], [T.suhu, [10, 4.9, -2.2], 22, 9, 6.6], [T.pijar + 0.4, [10, 4.8, -2.2], 17, 10, 7.4], [BEAT.lampu.t1, [9.6, 4.0, -2.4], 10, 15, 10.5],
        // the switch: open, the light dies; closed, light again; low along the wire, the slow walk; out to the whole loop
        [T.sakelar - 0.6, [-2.6, 1.4, -7.6], 12, 21, 13.5], [T.sakelar + 0.8, [-2.4, 1.4, -7.6], 8, 21, 13.2], [T.buka - 0.1, [5.0, 2.5, -5.6], -12, 23, 20.5], [T.padam, [5.2, 2.5, -5.5], -16, 23, 20.2], [T.tutup + 1.2, [5.3, 2.5, -5.5], -19, 23, 20],
        [T.pelan - 1.3, [4.2, 0.85, -9.1], 22, 27, 5.8], [T.pelan + 0.9, [3.7, 0.85, -9.2], 30, 26, 5.6], [T.dorong - 0.15, WIDE, 6, 44, 34.5],
        [T.nyala + 0.6, WIDE, 2, 43, 34], [T.hKabel, [0.6, 1.8, -1.2], -6, 40, 35.5], [T.end, [0.9, 2.4, -1.4], -11, 37, 36],
      ]);

      const tmp = [0, 0, 0], tmp2 = [0, 0, 0], V3 = new THREE.Vector3(), WHITE = new THREE.Color(1, 1, 1), col = new THREE.Color();
      let ionsDone = false;
      const locate = (sig) => { sig = ((sig % LOOP) + LOOP) % LOOP; for (const q of PIECES) if (sig < q.s1) return [q, sig - q.s0]; return [PIECES[4], cable3.L - 0.001]; };
      const bladeQ = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1), HV = new THREE.Vector3(...HINGE);

      return {
        update(t) {
          clock.value = t;
          // --- camera and lens (first: the tags face it)
          const { pos: p, aim: a } = cam(t);
          K.look(camera, p, a); camera.updateMatrixWorld();
          K.focus(camera, a, 0.0048 * Math.hypot(p[0] - a[0], p[1] - a[1], p[2] - a[2]));
          sky.position.copy(camera.position);
          // --- light: the afternoon sun sinks while the circuit is built, so the bulb becomes the light of the scene
          const dk = dusk(t), lamp = lampLevel(t);
          sun.intensity = K.lerp(3.4, 1.75, dk); skyL.intensity = K.lerp(0.85, 0.62, dk); scene.environmentIntensity = K.lerp(0.55, 0.4, dk); skyU.gain.value = K.lerp(1, 0.86, dk);
          lampLight.intensity = 70 * lamp;
          filMat.emissiveIntensity = 7 * lamp; filMat.color.set(lamp > 0.05 ? '#fff0d8' : '#8c7f73');
          for (const g of [glassBack, glassFront]) { const l = Math.min(1.3, lamp); g.material.color.setRGB(1 + 0.5 * l, 1 + 0.32 * l, 1 + 0.1 * l); g.material.opacity = 0.09 + 0.04 * l; }

          // --- the copper atom: electrons circle; the outer one flashes, wobbles and leaves; then the atom shrinks into its slot
          const shrink = heroPose(t);
          hero.visible = shrink < 1 && t > T.muncul;
          if (hero.visible) {
            protons.scale.setScalar(grow(-1, t)); neutrons.scale.setScalar(grow(-1, t));
            for (let i = 0; i < 3; i++) rings[i].scale.setScalar(grow(i, t));
            const pq = K.seg(t, T.plus, T.plus + 0.3) * (1 - K.seg(t, T.isiEnd + 0.5, T.isiEnd + 1.5));
            nucMats.p.emissive.setRGB(0.45 * pq, 0.12 * pq, 0.05 * pq);
            HE.forEach((e, i) => {
              let s = 1, br = 1 + 0.9 * K.seg(t, T.minus, T.minus + 0.3) * (1 - K.seg(t, T.isiEnd + 0.5, T.isiEnd + 1.5));
              if (i === OUTER) { br += 2.2 * Math.max(0, Math.sin((t - T.luar) * 7)) * K.seg(t, T.luar, T.luar + 0.1) * (1 - K.seg(t, T.lepas - 0.3, T.lepas)); if (t >= T.lepas) s = 0; }
              heLocal(i, t, tmp); K.place(heMesh, i, tmp, [0, 0, t * 2 + i], s); heMesh.setColorAt(i, col.setScalar(br));
            });
            heMesh.instanceMatrix.needsUpdate = true; heMesh.instanceColor.needsUpdate = true;
            rings[3].material.emissive.setRGB(0, 0, 0);
            const rg = K.seg(t, T.luar, T.luar + 0.2) * (1 - K.seg(t, T.lepas, T.lepas + 0.4));
            rings[3].scale.setScalar(grow(3, t) * (1 + 0.05 * Math.sin((t - T.lemah) * 9) * K.seg(t, T.lemah, T.lemah + 0.3) * (1 - K.seg(t, T.lepas - 0.2, T.lepas))));
            rings[3].material.emissive.setRGB(0.2 * rg, 0.55 * rg, 0.55 * rg);
            const pullOn = K.seg(t, T.plus, T.plus + 0.4) * (1 - K.seg(t, T.isiEnd + 0.3, T.isiEnd + 1.0));
            pullMesh.visible = pullOn > 0.001;
            if (pullMesh.visible) {
              PULL.forEach((ei, j) => { heLocal(ei, t, tmp); const L = Math.hypot(tmp[0], tmp[1]); for (let k = 0; k < PULL_N; k++) { const f = ((t * 0.7 + k / PULL_N + j * 0.13) % 1), r = K.lerp(L - 0.09, NUC.R + 0.04, f); K.place(pullMesh, j * PULL_N + k, [tmp[0] / L * r, tmp[1] / L * r, 0], null, pullOn * Math.sin(f * Math.PI)); } });
              pullMesh.instanceMatrix.needsUpdate = true;
            }
          }

          // --- copper atoms: they pop in as their stretch of copper is laid
          if (!(ionsDone && t > T.positif + 2)) {
            ION.forEach((o, i) => { const k = K.spring(t - o.born, 2.6, 0.45); K.place(ionMesh, i, o.p, [K.hash(i, 1) * 3, K.hash(i, 2) * 3, 0], Math.max(0, k)); });
            ionMesh.instanceMatrix.needsUpdate = true; ionsDone = t > T.positif + 2;
          }
          // --- free electrons: first each sits on its copper atom; then it breaks away and hops at random, and while the
          // loop is closed all of them also drift, slowly, from the minus pole round to the plus pole
          const drift = D(t), flow = flowing(t), flash = t > T.dorong ? 2.4 * Math.exp(-(t - T.dorong) * 2.2) : 0;
          const comet = t > T.cometNeg - 0.2 && t < T.cometPos + 0.6 ? (t < T.cometLamp ? K.map(t, T.cometNeg, T.cometLamp, 0, FIL_SIG) : K.map(t, T.cometLamp, T.cometPos, FIL_SIG, LOOP)) : -99;
          const cometK = comet > -90 ? K.seg(t, T.cometNeg - 0.2, T.cometNeg) * (1 - K.seg(t, T.cometPos, T.cometPos + 0.6)) : 0;
          const sheen = K.map(t, T.hKabel, T.hKabel + 1.8, -2, LOOP + 2), sheenK = K.seg(t, T.hKabel - 0.1, T.hKabel + 0.2) * (1 - K.seg(t, T.hKabel + 1.6, T.hKabel + 2.0));
          cableUniforms.uComet.value.set(comet, cometK, sheen, sheenK);
          const amp = flow ? 0.55 : 1;
          EL.forEach((e, i) => {
            if (t < e.born) { K.place(elMesh, i, [0, -50, 0], null, 0); return; }
            const grow = Math.min(1, K.spring(t - e.born, 2.6, 0.5));
            let pos, dev = false;
            if (t < e.rel) {       // bound: circling its own copper atom
              const o = ION[e.ion], q = PIECES[o.pi].p, an = e.ph + t * 4.2, fr = q.frame(o.s);
              const r = 0.12 + (t > T.lemah && t < T.lepas ? 0.025 * Math.sin(t * 20 + i) : 0);
              pos = [o.p[0] + (fr.b[0] * Math.cos(an) + fr.t[0] * Math.sin(an)) * r + fr.u[0] * 0.09, o.p[1] + (fr.b[1] * Math.cos(an) + fr.t[1] * Math.sin(an)) * r + fr.u[1] * 0.09, o.p[2] + (fr.b[2] * Math.cos(an) + fr.t[2] * Math.sin(an)) * r + fr.u[2] * 0.09];
            } else {
              const tau = t - e.rel, kk = Math.floor(tau / e.per), f = tau / e.per - kk, w = K.smooth(0.5, 1, f);
              const hs = (k) => (k <= 0 ? 0 : (K.hash(i, k, 1) - 0.5) * 0.62), hb = (k) => (k <= 0 ? 0 : (K.hash(i, k, 2) - 0.5) * 0.8);
              let sig = e.sig + K.lerp(hs(kk), hs(kk + 1), w) * amp + drift;
              let b = K.clamp(e.b + K.lerp(hb(kk), hb(kk + 1), w) * amp, -0.5, 0.5);
              if (e.segOnly && t < T.c1m) sig = K.clamp(sig, PIECES[0].s0 + SEG.a + 0.08, PIECES[0].s0 + SEG.b - 0.08);
              const [q, s] = locate(sig);
              if (!q.cable) { if (e.ci !== 2) { K.place(elMesh, i, [0, -50, 0], null, 0); return; } dev = true; }
              const bob = 0.11 + 0.025 * Math.sin(t * 5 + e.ph);
              pos = q.p.at(s, b * q.lat, q.cable ? bob : 0.02, tmp);
              if (q.blade) {      // on the blade: turn with it
                const ang = bladeAngle(t);
                if (ang > 0.001 && pos[1] > HINGE[1] - 0.05 && Math.abs(pos[0] - HINGE[0]) > 0.02) { V3.set(pos[0], pos[1], pos[2]).sub(HV).applyQuaternion(bladeQ.setFromAxisAngle(Z, ang)).add(HV); pos = [V3.x, V3.y + 0.2, V3.z]; }
                else if (pos[1] > HINGE[1] - 0.05) pos[1] += 0.2;
              }
              // the hero atom's outer electron flies from its shell down into the copper
              if (i === HERO_E && t < T.lepas + 0.7) { const u = K.ease.inOut(K.seg(t, T.lepas, T.lepas + 0.7)); pos = [K.lerp(OUT_AT[0], pos[0], u), K.lerp(OUT_AT[1], pos[1], u) + Math.sin(u * Math.PI) * 0.6, K.lerp(OUT_AT[2], pos[2], u)]; }
            }
            const sc = (dev ? 0.7 : 1) * grow;
            K.place(elMesh, i, pos, [0, t * 2 + i, 0], sc);
            let br = 1 + flash;
            if (cometK > 0) { const dd = e.sig + drift - comet; br += 1.6 * cometK * Math.exp(-dd * dd / 1.2); }
            if (i === HERO_E && t < T.lepas + 1) br += 1.5;
            elMesh.setColorAt(i, col.setScalar(br));
          });
          elMesh.instanceMatrix.needsUpdate = true; elMesh.instanceColor.needsUpdate = true;
          // --- plastic: atoms with their electrons held tight, circling in place
          PL.forEach((q, i) => {
            const k = Math.max(0, Math.min(1.2, K.spring(t - q.born, 2.6, 0.5)));
            K.place(plMesh, i, q.p, null, k);
            const an = q.ph + t * 6.5, r = 0.1;
            K.place(plEMesh, i, [q.p[0] + (q.fr.b[0] * Math.cos(an) + q.fr.t[0] * Math.sin(an)) * r + q.fr.u[0] * 0.05, q.p[1] + (q.fr.b[1] * Math.cos(an) + q.fr.t[1] * Math.sin(an)) * r + q.fr.u[1] * 0.05, q.p[2] + (q.fr.b[2] * Math.cos(an) + q.fr.t[2] * Math.sin(an)) * r + q.fr.u[2] * 0.05], null, k);
          });
          plMesh.instanceMatrix.needsUpdate = true; plEMesh.instanceMatrix.needsUpdate = true;
          // --- caps on the cut ends of the wire
          for (const c of CAPS) { c.m.visible = t > c.on && t < c.off; c.m.scale.setScalar(1); }

          // --- the battery pops up; electrons pile on its minus pole; "1,5 V" is stamped; it pulses at the end
          const bk = K.spring(t - T.baterai, 2.2, 0.42);
          battery.visible = t > T.baterai; battery.scale.set(Math.max(0.001, bk), Math.max(0.001, bk), Math.max(0.001, bk));
          v15.visible = t > T.v15; v15.scale.setScalar(Math.max(0.001, K.spring(t - T.v15, 3.0, 0.35)));
          const bp = t > T.hBaterai ? Math.exp(-(t - T.hBaterai) * 2.5) : 0; batBody.scale.setScalar(1 + 0.04 * bp);
          PILE.forEach((q, i) => {
            const k = Math.max(0, K.spring(t - q.t0, 3, 0.5)), go = K.seg(t, T.positif + i * 0.012, T.positif + 0.5 + i * 0.012, K.ease.in);
            const x = NEG[0] + q.x + 0.03 * Math.sin(t * 6 + q.ph), y = NEG[1] + q.y + 0.03 * Math.cos(t * 5 + q.ph), z = NEG[2] + 0.12 + 0.05 * Math.sin(t * 3 + q.ph);
            const into = cable1.at(0.8, 0, 0.12);
            K.place(pileMesh, i, [K.lerp(x, into[0], go), K.lerp(y, into[1], go), K.lerp(z, into[2], go)], [0, t + i, 0], t < q.t0 || go >= 1 ? 0 : k * (1 - go * 0.6));
          });
          pileMesh.instanceMatrix.needsUpdate = true;

          // --- the bulb and the switch pop up as the wire reaches them
          const lk = K.spring(t - (T.lampu - 0.05), 2.2, 0.42); bulb.visible = t > T.lampu - 0.05; bulb.scale.setScalar(Math.max(0.001, lk));
          const sk = K.spring(t - (T.sw - 0.15), 2.4, 0.42); sw.visible = t > T.sw - 0.15; sw.scale.setScalar(Math.max(0.001, sk));
          blade.rotation.z = bladeAngle(t);

          // --- flags and tags
          FLAGS.forEach((f) => f.pop(t, f.wins));
          const nucW = tilt.localToWorld(V3.set(0, 0, 0)).toArray();
          const pPro = tilt.localToWorld(V3.set(-0.17, 0.22, 0.22)).toArray(), pNeu = tilt.localToWorld(V3.set(0.2, 0.18, 0.2)).toArray();
          const eW = (i) => tilt.localToWorld(V3.fromArray(heLocal(i, t))).toArray();
          const tEnd = T.isiEnd + 0.6;
          TAGS.inti.set(t, camera, nucW, [-2.6, -1.7, 0.4], T.inti, tEnd);
          TAGS.proton.set(t, camera, pPro, [-3.0, 1.45, 0.2], T.proton, tEnd, T.protonQ);
          TAGS.neutron.set(t, camera, pNeu, [2.7, 1.5, 0.2], T.neutron, tEnd, T.neutronQ);
          TAGS.elektron.set(t, camera, eW(5), null, T.elektron, tEnd, T.elektronQ, [ATOM[0] + 2.3, ATOM[1] + 0.55, ATOM[2] + 0.4]);
          TAGS.tarik.set(t, camera, nucW, [2.6, -2.3, 0.4], T.tarik, tEnd);
          TAGS.tembaga.set(t, camera, cable1.at(SEG.a + 0.9, -0.2, 0.05), [-0.6, 1.4, 0.6], T.tembaga, T.luar - 0.6);
          TAGS.plastik.set(t, camera, cable1.at(SEG.b - 1.6, 0.74, 0.02), [-0.9, 1.3, 0.5], T.plastik, BEAT.isolator.t1);
          TAGS.neg.set(t, camera, [NEG[0], NEG[1] + 0.6, NEG[2] + 0.2], [1.3, 1.6, 0.6], T.kutubNeg, T.tegangan + 1.3);
          TAGS.pos.set(t, camera, [POS[0], POS[1] + 0.3, POS[2]], [0.9, 1.3, 0.2], T.positif, T.rangkaian - 0.2);
          TAGS.filamen.set(t, camera, [BULB[0] + 0.3, FIL_Y + 0.05, BULB[2]], [1.9, 1.5, 0.6], T.filamen, BEAT.lampu.t1 + 0.4);
          TAGS.suhu.set(t, camera, [BULB[0] - 0.35, FIL_Y, BULB[2]], [-2.2, -1.5, 0.6], T.suhu, BEAT.lampu.t1 + 0.4);
          TAGS.terbuka.set(t, camera, [-HINGE[0] + 0.8, 2.3, SWITCH[2]], [0.6, 1.2, 0.3], T.buka, T.tutup - 0.25);
          TAGS.tertutup.set(t, camera, [-HINGE[0] + 0.2, 1.4, SWITCH[2]], [0.6, 1.3, 0.3], T.tutup, T.pelan - 1.6);
          TAGS.rBaterai.set(t, camera, [BAT[0] + 1.2, BAT[1] + RB, BAT[2] + 1.0], [0.4, 0.75, 0.2], T.hBaterai, 1e9);
          TAGS.rKabel.set(t, camera, cable1.at(cable1.L * 0.62, 0, 0.2), [0.3, 0.8, 0.2], T.hKabel, 1e9);
          TAGS.rLampu.set(t, camera, [BULB[0] - 1.4, 5.9, BULB[2]], [-1.3, 0.5, 0.2], T.hLampu, 1e9);
        },
      };
    },

    // ---------------------------------------------------------------- sound (voiceover mode: narration on top)
    sound(k) {
      const r = K.rng(7);
      k.music('pad', 0, T.end, { bpm: 52, gain: 0.7, chords: [['D4', 'F#4', 'A4', 'C#5'], ['B3', 'D4', 'F#4', 'A4'], ['G3', 'B3', 'D4', 'F#4'], ['A3', 'C#4', 'E4', 'G#4']] });
      k.bed('room', 0, T.end, { gain: 0.5 });
      k.withMinor(() => {
        // the atom grows out of a speck: a sparkle, then a rising note for each shell
        k.play('sparkle', T.muncul + 0.1, { gain: 0.45, n: 5 });
        ['C6', 'E6', 'G6', 'C7'].forEach((f, i) => k.play('blip', T.muncul + 0.6 + 0.38 * i, { f, gain: 0.35, type: 'sine', dur: 0.09 }));
        // the atom: electrons circling, a faint glassy shimmer now and then
        for (let t = 0.3; t < T.isiEnd; t += 1.6 + r() * 0.9) k.tone(t, { f: [[0, 1900 + r() * 500], [0.3, 2600 + r() * 600]], dur: 0.35, gain: 0.02, a: 0.08, pan: -0.3 + r() * 0.6, verb: 0.4 });
        // tags on the atom
        [[T.inti, 'C6'], [T.proton, 'E6'], [T.neutron, 'D6'], [T.elektron, 'G6'], [T.tarik, 'A5']].forEach(([t, f], i) => { k.play('pop', t, { gain: 0.5, f: 700 + i * 60 }); k.play('blip', t + 0.08, { f, gain: 0.5 }); });
        [T.protonQ, T.neutronQ, T.elektronQ].forEach((t) => k.play('click', t, { gain: 0.6 }));
        k.play('riser', T.plus, { dur: 1.6, gain: 0.35 });
        // the copper bar unfolds, its atoms pop in, electrons let go and hop
        k.play('paper', T.kabel, { dur: 1.2, gain: 0.8 });
        for (let i = 0; i < 26; i++) k.play('tick', T.kabel + 0.7 + i * 0.06 + r() * 0.03, { gain: 0.35, f: 3800 + r() * 1800, pan: -0.5 + i / 26 });
        k.play('pop', T.tembaga, { gain: 0.6, f: 640 });
        for (let i = 0; i < 4; i++) k.tone(T.luar + i * 0.14, { f: 'E6', dur: 0.08, gain: 0.04, pan: 0.2 });
        for (let t = T.pindah; t < BEAT.isolator.t1; t += 0.11 + r() * 0.16) k.tone(t, { f: [[0, 2400 + r() * 1500], [0.05, 1800 + r() * 900]], dur: 0.06, gain: 0.018, pan: r() * 1.2 - 0.6 });
        // the plastic wraps the copper
        k.play('tape', T.bungkus, { dur: 1.2, gain: 0.7 }); k.play('pop', T.plastik, { gain: 0.6, f: 600 });
        k.play('tock', T.alir, { gain: 0.35, f: 520 });
        // electrons gather on the minus pole
        for (let i = 0; i < 12; i++) k.play('blip', T.kumpul + i * 0.15, { f: 600 + i * 70, gain: 0.35, type: 'sine', dur: 0.05 });
        k.play('pop', T.kutubNeg, { gain: 0.6, f: 560 });
        // the wire unfolding round the loop
        for (let u = 0; u < 1; u += 0.03 + r() * 0.015) k.play('tick', K.lerp(T.c1a, T.positif - 0.1, u), { gain: 0.3, f: 2600 + 1400 * u, pan: Math.sin(u * 6.28) * 0.5 });
        // electricity running: a low hum while the loop is closed
        k.tone(T.positif, { f: 100, type: 'triangle', dur: T.buka - T.positif, gain: 0.03, a: 0.1, hold: T.buka - T.positif - 0.3, filter: 'lowpass', f2: 400 });
        k.tone(T.tutup, { f: 100, type: 'triangle', dur: T.end - T.tutup, gain: 0.03, a: 0.1, hold: T.end - T.tutup - 1.2, filter: 'lowpass', f2: 400 });
        k.play('pop', T.filamen, { gain: 0.6, f: 700 }); k.play('pop', T.suhu, { gain: 0.6, f: 760 });
      });
      // flags: pin in, paper round
      FLAG_TIMES().forEach((t, i) => { k.play('pop', t, { gain: 0.8, f: 520 + i * 40, pan: [-0.3, 0.1, 0.3, -0.4, 0, 0.3, 0.1][i] }); k.play('swish', t + 0.12, { gain: 0.45, dur: 0.2 }); k.play('tock', t + 0.3, { gain: 0.4, f: 700 }); });
      // flags 6 and 5 come back for the summary; a flag folding away is only a soft swish
      [T.hArus, T.hRangkaian].forEach((t, i) => { k.play('pop', t, { gain: 0.8, f: 760 + i * 40 }); k.play('swish', t + 0.12, { gain: 0.45, dur: 0.2 }); k.play('tock', t + 0.3, { gain: 0.4, f: 700 }); });
      FLAG_OFFS().forEach((t) => k.play('swish', t, { gain: 0.25, dur: 0.3, minor: true }));
      // the outer electron breaks away
      k.tone(T.lepas, { f: [[0, 900], [0.5, 2400]], dur: 0.55, gain: 0.08, a: 0.05, verb: 0.3 }); k.play('sparkle', T.lepas + 0.4, { gain: 0.5, n: 4 });
      // the battery arrives; 1,5 V is stamped
      k.play('thud', T.baterai + 0.05, { gain: 0.7, f: 110, pan: -0.3 }); k.play('pop', T.baterai + 0.1, { gain: 0.5, f: 420, pan: -0.3 });
      k.play('stamp', T.v15 + 0.05, { gain: 0.9, pan: -0.2 });
      // the wire reaches the bulb and the switch; the loop closes and the light comes on
      k.play('whoosh', T.c1a, { dur: 1.4, gain: 0.35, top: 1800 });
      k.play('pop', T.lampu, { gain: 0.8, f: 480, pan: 0.5 }); k.play('tock', T.lampu + 0.25, { gain: 0.4, f: 600, pan: 0.5 });
      k.play('pop', T.sw - 0.1, { gain: 0.6, f: 520 });
      k.play('click', T.positif, { gain: 1, f: 2400 }); k.play('success', T.positif + 0.08, { gain: 0.6, f: 'A5' }); k.play('sparkle', T.positif + 0.2, { gain: 0.5 });
      k.play('whoosh', T.cometNeg, { dur: T.cometPos - T.cometNeg + 0.3, gain: 0.25, top: 2200 });
      // the filament
      k.play('riser', T.pijar - 0.6, { dur: 0.8, gain: 0.4 }); k.play('sparkle', T.pijar + 0.2, { gain: 0.5 });
      // the switch: open (clack, the light dies), closed (clack, light)
      k.play('stamp', T.buka, { gain: 0.8 }); k.play('click', T.buka + 0.02, { gain: 0.8, f: 1500 }); k.tone(T.buka + 0.05, { f: [[0, 600], [0.4, 140]], dur: 0.45, gain: 0.08, filter: 'lowpass', f2: 1500 });
      k.play('stamp', T.tutup, { gain: 0.8 }); k.play('click', T.tutup, { gain: 0.9, f: 2400 }); k.play('ding', T.tutup + 0.06, { gain: 0.45, f: 'E6' });
      // every electron pushed at once; the bulb flares
      k.play('riser', T.dorong - 0.7, { dur: 0.75, gain: 0.4 }); k.play('sparkle', T.dorong, { gain: 0.7, n: 8 }); k.play('ding', T.nyala, { gain: 0.5, f: 'A5' });
      // the result: battery, wire, light
      k.play('tock', T.hBaterai, { gain: 0.5, f: 380 }); k.play('whoosh', T.hKabel, { dur: 1.8, gain: 0.3, top: 2000 }); k.play('success', T.hLampu, { gain: 0.55, f: 'D6' });
      k.play('sparkle', T.hCahaya, { gain: 0.5 });
    },
  });
  function FLAG_TIMES() { return [T.atom, T.konduktor, T.isolator, T.tegangan, T.rangkaian, T.arus, T.sakelar]; }
  // when the flags fold back into the ground (the same times as in build)
  function FLAG_OFFS() { return [T.bungkus - 0.3, BEAT.isolator.t1 + 0.5, BEAT.isolator.t1 + 0.7, T.v15 - 1.1, T.arus - 0.4, T.filamen - 1.8, T.pelan - 1.8]; }
}
