"""Render the site's typography as a static 1200x630 sharing image (Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1]
scale = 2
im = Image.new('RGB', (1200 * scale, 630 * scale), '#ff5b25')
draw = ImageDraw.Draw(im)
ink, lime = '#20221d', '#e9ff68'
def font(size, bold=False, display=False):
    name = 'Impact.ttf' if display else ('Arial Bold.ttf' if bold else 'Arial.ttf')
    return ImageFont.truetype('/System/Library/Fonts/Supplemental/' + name, size * scale)
def text(x, y, value, size, bold=False, display=False, fill=ink):
    draw.text((x*scale,y*scale),value,font=font(size,bold,display),fill=fill,anchor='lt')
def rect(box, fill): draw.rectangle(tuple(int(v*scale) for v in box),fill=fill)
def sparkle(x,y,r):
    points=[(x,y-r),(x+r*.2,y-r*.2),(x+r,y),(x+r*.2,y+r*.2),(x,y+r),(x-r*.2,y+r*.2),(x-r,y),(x-r*.2,y-r*.2)]
    draw.polygon([(int(a*scale),int(b*scale)) for a,b in points],fill=lime)

text(58,45,'THE INDEPENDENT SHARK TANK EDIT',21,True)
text(58,112,'BEST OF',114,display=True)
rect((49,248,1144,423),lime)
text(60,259,'SHARK TANK',153,display=True)
text(58,463,'YOU HAVE YOURSELF A DEAL.',34,True)
text(58,555,'thebestofsharktank.com',24)
sparkle(1081,117,43)
sparkle(1003,191,18)
sparkle(1119,519,24)
im=im.resize((1200,630),Image.Resampling.LANCZOS)
output=root/'dist/assets/social-preview-20261127.png'
im.save(output,optimize=True)
print(output)
