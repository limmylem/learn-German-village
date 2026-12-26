#!/usr/bin/env python3
"""Makes the TikTok / Instagram videos: python marketing/make.py [video name ...]
Needs: pip install piper-tts numpy, ffmpeg, Node with Playwright, and the voice file (see README.md).
Test pictures instead of a video: STILLS=1,4,8 python marketing/make.py 1-der-die-das"""
import json, os, subprocess, sys, wave
from pathlib import Path
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig

HERE = Path(__file__).parent
OUT = Path(os.environ.get("OUT", HERE / "out")); TMP = OUT / "tmp"; TMP.mkdir(parents=True, exist_ok=True)
VOICE = PiperVoice.load(os.environ.get("VOICE", str(HERE / "voice/de_DE-thorsten-medium.onnx")))
SR = VOICE.config.sample_rate
SCRIPTS = json.loads((HERE / "scripts.json").read_text(encoding="utf-8"))
GAME_WORDS = ["das Geld", "das Wasser", "der Kaffee"]  # things on the first, open square

def say(text):
    a = np.concatenate([c.audio_float_array for c in VOICE.synthesize(text, SynthesisConfig(length_scale=1.15))])
    return a / max(1e-6, np.abs(a).max()) * .85

def tone(f, d, kind="square", vol=.2):
    t = np.arange(int(SR * d)) / SR
    s = np.sign(np.sin(2 * np.pi * f * t)) if kind == "square" else 2 / np.pi * np.arcsin(np.sin(2 * np.pi * f * t))
    return s * vol * np.exp(-t * 5 / d)

def music(total):
    out = np.zeros(int(SR * total)); step = .25
    chords = [(262, 330, 392, 523), (196, 247, 294, 392), (220, 262, 330, 440), (175, 220, 262, 349)]
    for n in range(int(total / step)):
        c = chords[n // 8 % 4]
        put(out, n * step, tone(c[[0, 2, 1, 3, 2, 1, 3, 2][n % 8]], .24, "tri", .11))
        if n % 4 == 0: put(out, n * step, tone(c[0] / 2, .45, "tri", .2))
    fade = int(SR * .8); out[-fade:] *= np.linspace(1, 0, fade)
    return out

def put(buf, at, s):
    i = int(at * SR); s = s[:max(0, len(buf) - i)]; buf[i:i + len(s)] += s

def build(name, v):
    scenes, snd, t = [], [], 0.0            # snd: (time, samples, is_voice)
    def add(d, **s):
        nonlocal t; scenes.append(dict(s, t=round(t, 3), d=round(d, 3))); t += d
    hook = say(v["say"]); snd.append((.15, hook, True))
    add(max(2.2, len(hook) / SR + .6), type="hook", **{k: v[k] for k in ("hook", "sub", "emo") if k in v})
    n = len(v.get("items", []))
    for i, it in enumerate(v.get("items", []), 1):
        base = dict(it, type=v["type"], i=i, of=n)
        reveal = {"gender": 2.2, "parts": 3.0, "friend": 1.6, "rule": 1.3}[v["type"]]
        for k in range(int(reveal / .5)): snd.append((t + k * .5, tone(880, .05, vol=.07), False))
        snd += [(t + reveal, tone(784, .1), False), (t + reveal + .09, tone(1175, .25), False)]
        if v["type"] == "rule":
            at, x = [], reveal + .35
            for e in it["ex"]:
                a = say(e[0]); at.append(round(x, 3)); snd.append((t + x, a, True)); x += len(a) / SR + .35
            add(x + .5, reveal=reveal, at=at, **base)
        else:
            word = f"{it['a']} {it['w']}" if v["type"] == "gender" else it["w"]
            a = say(word); snd.append((t + reveal + .3, a, True))
            if v["type"] == "friend": snd.append((t + .1, a, True))
            add(reveal + .3 + len(a) / SR + (1.5 if len(it["en"]) > 20 else 1.0), reveal=reveal, **base)
    if v["type"] == "game":
        texts = ["Walk up to something grey", "Learn its German word", "It gets its colour back"]
        for k, txt in zip(GAME_WORDS[:v["words"]], texts):
            a = say(k); snd.append((t + 1.35, a, True)); snd.append((t + 1.1, tone(1175, .2), False)); snd.append((t + 2.9, tone(784, .15), False))
            add(3.9, type="cap", text=txt, k=k, open=1.1, shut=2.9)
        for i, txt in zip((2, 5, 7, 9), ["10 villages", "5,000 most common words", "From zero to B2 vocabulary", "One village at a time"]):
            snd.append((t, tone(523, .15), False)); add(1.6, type="cap", text=txt, v=i)
    bye = say("Viel Spaß!"); snd.append((t + .4, bye, True)); add(3.0, type="cta")
    voice = np.zeros(int(SR * t)); fx = np.zeros_like(voice)
    for at, s, is_voice in snd: put(voice if is_voice else fx, at, s)
    env = np.convolve(np.abs(voice) > .02, np.ones(int(SR * .2)) / int(SR * .2), "same")
    mix = voice + fx + music(t)[:len(voice)] * (1 - .6 * np.clip(env, 0, 1))
    mix = np.tanh(mix); wav = TMP / f"{name}.wav"
    with wave.open(str(wav), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32000).astype(np.int16).tobytes())
    tl = TMP / f"{name}.json"; tl.write_text(json.dumps(dict(type=v["type"], total=t, audio=str(wav), scenes=scenes)), encoding="utf-8")
    return tl, t

names = sys.argv[1:] or list(SCRIPTS)
jobs = []
for i, name in enumerate(names):
    tl, t = build(name, SCRIPTS[name])
    st = os.environ.get("STILLS")
    cmd = ["node", str(HERE / "render.mjs"), str(tl), str(OUT / (name if st else name + ".mp4")), str(8801 + i)] + ([st] if st else [])
    print(f"{name}: {t:.1f}s"); jobs.append((name, cmd))
running, bad = [], []
while jobs or running:                       # three at a time
    while jobs and len(running) < 3:
        n, c = jobs.pop(0); running.append((n, subprocess.Popen(c)))
    n, p = running.pop(0)
    (bad.append(n) if p.wait() else print("done", n))
sys.exit("failed: " + ", ".join(bad) if bad else 0)
