"""Kamiel photobombs the doorbell picture: Kamiel, Heidi or one of the pets is put into the camera still,
as if they were standing in the street, so that the photo in Telegram always has one of them in it.

Spots (Studio → Deurbel): places in the picture where someone can stand, each {x, y, h}: the feet as fractions
of the picture, and how tall Kamiel would be there (fraction of the picture's height). Without spots Kamiel
peeks in from a bottom corner, close to the lens.

Pure Pillow + numpy; nothing here talks to Home Assistant."""
import io
import json
import os
import random

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
STATIC = os.path.join(HERE, "static")
KAMIEL_ROWS = 68.5   # Kamiel is 68.5 of his own pixels tall; a pet pixel is as big as one of his (display.html: PET_U)
PET_S = {"wifi": 1, "snoet": .85, "pippa": 1, "pebbels": 1.03, "dobby": .95}
_SPR = {}


def _crop(im):
    bb = im.getchannel("A").point(lambda a: 255 if a > 20 else 0).getbbox()
    return im.crop(bb) if bb else im


def _llama(which):
    if which not in _SPR:
        _SPR[which] = _crop(Image.open(os.path.join(STATIC, which, "stand.webp")).convert("RGBA"))
    return _SPR[which]


def _pet(name, pose="stand"):
    key = "pet:" + name + ":" + pose
    if key not in _SPR:
        src = open(os.path.join(STATIC, "pets.js"), encoding="utf-8").read()
        art = json.loads(src[src.index("{"):src.rindex("}") + 1])[name]
        fr = art["frames"].get(pose) or art["frames"]["stand"]
        rows, pal = fr["rows"], fr["pal"]
        im = Image.new("RGBA", (art["w"], art["h"]), (0, 0, 0, 0))
        px = im.load()
        for y, row in enumerate(rows):
            for x, ch in enumerate(row):
                c = pal.get(ch)
                if c:
                    px[x, y] = tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) + (255,)
        _SPR[key] = (_crop(im), art["h"])
    return _SPR[key]


def _is_gray(arr):
    """A night picture from an infrared camera has (almost) no colour."""
    r, g, b = arr[..., 0].astype(int), arr[..., 1].astype(int), arr[..., 2].astype(int)
    return float(np.mean(np.abs(r - g) + np.abs(g - b))) < 6


def _paste(photo, spr, feet_x, feet_y, height, flip, rng, shadow=True):
    """Put a sprite into the photo so it looks like it belongs there: same light, same colour cast,
    as soft as the camera, a bit of the camera's noise, a shadow under the feet."""
    W, H = photo.size
    sc = height / spr.height
    w, h = max(2, int(spr.width * sc)), max(2, int(height))
    s = spr.resize((w, h), Image.LANCZOS)
    if flip:
        s = s.transpose(Image.FLIP_LEFT_RIGHT)
    x0, y0 = int(feet_x - w / 2), int(feet_y - h)
    arr = np.asarray(photo).astype(np.float32)
    # the light and colour around where they stand
    bx0, by0, bx1, by1 = max(0, x0 - w), max(0, y0), min(W, x0 + 2 * w), min(H, y0 + h + 20)
    if bx1 <= bx0 or by1 <= by0:
        bx0, by0, bx1, by1 = 0, 0, W, H
    around = arr[by0:by1, bx0:bx1].reshape(-1, 3)
    mean = around.mean(0) if around.size else arr.reshape(-1, 3).mean(0)
    lum = float(mean.mean())
    sa = np.asarray(s).astype(np.float32)
    rgb, alpha = sa[..., :3], sa[..., 3:4]
    k = max(.28, min(1.08, (lum / 128.0) ** .8))   # darker street = darker Kamiel
    rgb = rgb * k
    tint = mean / max(1.0, mean.mean())
    rgb = rgb * (.75 + .25 * tint)   # a little of the street's colour (street light, red glow)
    g0 = rgb.mean(-1, keepdims=True)   # in the dark colours fade (a camera at night sees little colour)
    sat = .45 + .55 * min(1.0, lum / 150)
    rgb = g0 + (rgb - g0) * sat
    rgb = rgb * .9 + mean * .1   # and a little haze of the air in between
    if _is_gray(arr):
        g = rgb.mean(-1, keepdims=True)
        rgb = np.repeat(g, 3, -1)
    # the camera's noise
    noise = float(np.std(arr[::4, ::4] - np.asarray(photo.filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32)[::4, ::4]))
    rgb = rgb + np.random.default_rng(rng.randrange(1 << 30)).normal(0, max(1.5, noise * .8), rgb.shape)
    out = np.concatenate([np.clip(rgb, 0, 255), alpha], -1).astype(np.uint8)
    s = Image.fromarray(out, "RGBA")
    # as soft as the camera at that size
    s = s.filter(ImageFilter.GaussianBlur(.6 + h / 260 + (1.6 if not shadow else 0)))   # close to the lens: a little out of focus
    base = photo.convert("RGBA")
    if shadow and feet_y < H:
        sh = Image.new("L", (W, H), 0)
        ImageDraw.Draw(sh).ellipse([feet_x - w * .45, feet_y - h * .035, feet_x + w * .45, feet_y + h * .035], fill=int(110 * min(1, lum / 90 + .3)))
        sh = sh.filter(ImageFilter.GaussianBlur(max(2, h / 40)))
        dark = Image.new("RGBA", (W, H), (0, 0, 0, 255))
        dark.putalpha(sh)
        base = Image.alpha_composite(base, dark)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    layer.paste(s, (x0, y0), s)
    return Image.alpha_composite(base, layer).convert("RGB")


def photobomb(jpeg, spots=None, pets=None, seed=None):
    """Returns a new JPEG with one (sometimes two) of them in it; the original if anything goes wrong."""
    try:
        rng = random.Random(seed)
        photo = Image.open(io.BytesIO(jpeg)).convert("RGB")
        W, H = photo.size
        pets = [p for p in (pets or list(PET_S)) if p in PET_S] or ["wifi"]
        who = rng.choices(["kamiel", "heidi", "pet"], weights=[45, 25, 30])[0]
        cast = [who]
        if who != "pet" and rng.random() < .3:
            cast.append("pet")
        spots = [s for s in (spots or []) if 0 <= s.get("x", -1) <= 1 and 0 <= s.get("y", -1) <= 1.2 and s.get("h", 0) > .02]
        if spots:
            sp = max(spots, key=lambda q: q["h"]) if cast == ["pet"] else rng.choice(spots)   # a pet alone: the nearest spot, or it's lost
            fx, fy, kh = sp["x"] * W, sp["y"] * H, sp["h"] * H
            flip = rng.random() < .5
            for i, c in enumerate(cast):
                if c == "pet":
                    name = rng.choice(pets)
                    spr, rows = _pet(name, rng.choice(["stand", "sit"]))
                    ph = kh * PET_S[name] * spr.height / KAMIEL_ROWS * (1.5 if len(cast) == 1 else 1)
                    dx = 0 if len(cast) == 1 else (kh * .42) * (1 if not flip else -1)
                    photo = _paste(photo, spr, fx + dx, fy + kh * .01, ph, (not flip) if len(cast) > 1 else flip, rng)
                else:
                    photo = _paste(photo, _llama(c), fx, fy, kh, flip, rng)
        else:   # no spots: peeking in from a bottom corner, close to the lens
            right = rng.random() < .5
            c = cast[0]
            if c == "pet":
                name = rng.choice(pets)
                spr, rows = _pet(name)
                photo = _paste(photo, spr, W * (.88 if right else .12), H * 1.08, H * .42, not right, rng, shadow=False)
            else:
                # the llamas face left: on the right side they look into the picture, on the left they are mirrored
                photo = _paste(photo, _llama(c), W * (.92 if right else .08), H * 1.3, H * .78, not right, rng, shadow=False)
        out = io.BytesIO()
        photo.save(out, "JPEG", quality=88)
        return out.getvalue()
    except Exception:
        return jpeg
