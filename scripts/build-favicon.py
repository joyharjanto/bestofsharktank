"""Render the code-native shark-fin icon in browser and Apple formats (Pillow)."""
from pathlib import Path
from PIL import Image, ImageDraw
root = Path(__file__).resolve().parents[1] / 'dist'
svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#ff5b25"/><path d="M10 47Q28 35 43 10Q34 34 54 47Z" fill="#20221d"/><path d="M10 49Q20 43 32 49Q44 55 54 48V54Q44 61 32 55Q20 49 10 55Z" fill="#e9ff68"/></svg>'''
(root / 'assets/favicon-20261130.svg').write_text(svg)
scale = 16
im = Image.new('RGBA', (64*scale,64*scale))
d = ImageDraw.Draw(im)
d.rounded_rectangle((0,0,64*scale-1,64*scale-1),radius=14*scale,fill='#ff5b25')
def q(a,b,c,n=64):
 return [((1-t)**2*a[0]+2*(1-t)*t*b[0]+t*t*c[0],(1-t)**2*a[1]+2*(1-t)*t*b[1]+t*t*c[1]) for t in [i/n for i in range(n+1)]]
fin=q((10,47),(28,35),(43,10))+q((43,10),(34,34),(54,47))
d.polygon([(round(x*scale),round(y*scale)) for x,y in fin],fill='#20221d')
wave=q((10,49),(20,43),(32,49))+q((32,49),(44,55),(54,48))+q((54,54),(44,61),(32,55))+q((32,55),(20,49),(10,55))
d.polygon([(round(x*scale),round(y*scale)) for x,y in wave],fill='#e9ff68')
for size,name in [(32,'assets/favicon-20261130.png'),(180,'apple-touch-icon.png'),(192,'assets/site-icon-192.png'),(512,'assets/site-icon-512.png')]:
 im.resize((size,size),Image.Resampling.LANCZOS).save(root/name)
im.save(root/'favicon.ico',format='ICO',sizes=[(16,16),(32,32),(48,48)])
print('Rendered SVG, PNG, ICO, and Apple icons.')
