"""Encode Blender frames as local one-shot WebP clips and export launcher icons."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
FRAMES = ROOT / 'scripts' / 'art' / 'output'
ART = ROOT / 'assets' / 'igralnica'
ICONS = ROOT / 'assets' / 'icons'

def encode(name):
    poster = Image.open(FRAMES / (name+'.png')).convert('RGBA')
    if name == 'mark':
        poster.save(ROOT / 'logo.png', optimize=True)
        poster.resize((240,240), Image.Resampling.LANCZOS).save(ART / 'mark.png', optimize=True)
        for size in (192,512,180,64):
            for mask in ([True,False] if size in (192,512) else [False]):
                key = {64:'favicon',180:'apple-touch-icon'}.get(size,
                      'icon-'+('maskable-' if mask else '')+str(size))
                dim = int(size*(.755 if mask else .96))
                tile = Image.new('RGBA',(size,size), '#100e26' if mask or size==180 else (0,0,0,0))
                tile.alpha_composite(poster.resize((dim,dim),Image.Resampling.LANCZOS), ((size-dim)//2,)*2)
                if mask or size==180:
                    tile = tile.convert('RGB')
                tile.save(ICONS / (key+'.png'),optimize=True)
    else:
        poster.save(ART / (name+'.webp'),quality=94,method=6)
    frames = [Image.open(FRAMES / f'{name}-{i:04d}.png').convert('RGBA') for i in range(1,43)]
    for i, frame in enumerate(frames):
        x1,y1,x2,y2 = frame.getbbox()
        if min(x1,y1,frame.width-x2,frame.height-y2) < 1:
            raise ValueError(f'Check framing of {name} frame {i+1}')
    timeline = [round(i*1000/24) for i in range(len(frames)+1)]
    frames[0].save(ART / (name+'-action.webp'),save_all=True,append_images=frames[1:],
        loop=1,duration=[b-a for a,b in zip(timeline,timeline[1:])],quality=84,method=5)
    print(name, flush=True)

if __name__ == '__main__':
    for name in ('mark','cup','emso','vat','jwt','json','qif','pdf','xml','jwt-generator','image-resizer'):
        encode(name)
