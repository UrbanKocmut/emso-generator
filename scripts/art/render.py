"""Blender entry point. Render a poster, a 24 fps action, or save an editable scene."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import studio as s

args = sys.argv[sys.argv.index('--')+1:]
mode = args.pop(0)
s.OUT.mkdir(parents=True, exist_ok=True)
builders = {'emso':'badge', 'mark':'emblem', 'vat':'calculator', 'jwt':'lock',
            'json':'braces', 'qif':'pig', 'pdf':'sheets', 'xml':'tags',
            'jwt-generator':'key', 'image-resizer':'photo', 'cup':'cup'}
scene = s.scene
for name in args or builders:
    print('Building', name, flush=True)
    s.tracks.clear()
    getattr(s, builders[name])()
    for index in range(s.FRAMES+1):
        for obj, loc, rot, scale, sampler in s.tracks:
            offset, angle, *factor = sampler(index/s.FRAMES)
            obj.location = loc+s.Vector(offset)
            obj.rotation_euler = tuple(x+s.radians(y) for x,y in zip(rot,angle))
            obj.scale = scale*(factor[0] if factor else 1)
            for attr in ('location','rotation_euler','scale'):
                obj.keyframe_insert(data_path=attr, frame=index+1)
    scene.frame_set(1)
    if mode == 'save':
        scene.cycles.samples = 32
        scene.render.resolution_x = scene.render.resolution_y = 1254
        scene.render.filepath = '//frames/' + name + '-'
        s.bpy.ops.object.select_all(action='DESELECT')
        for area in s.bpy.context.screen.areas:
            if area.type == 'VIEW_3D':
                space = area.spaces.active
                space.overlay.show_overlays = False
                space.region_3d.view_perspective = 'CAMERA'
                space.shading.color_type = 'MATERIAL'
        s.bpy.ops.file.pack_all()
        s.bpy.ops.wm.save_as_mainfile(filepath=str(s.OUT / (name+'.blend')), compress=True)
    else:
        moving = mode == 'motion'
        scene.cycles.samples = {'draft':6, 'motion':8, 'poster':32}[mode]
        width = {'draft':380, 'motion':320, 'poster':1254 if name=='mark' else 576}[mode]
        scene.render.resolution_x = scene.render.resolution_y = width
        scene.render.filepath = str(s.OUT / (name+'-' if moving else name+'.png'))
        s.bpy.ops.render.render(animation=moving,write_still=not moving)
    for obj in list(scene.objects):
        if obj.type not in ('LIGHT','CAMERA'):
            s.bpy.data.objects.remove(obj,do_unlink=True)
    s.bpy.data.orphans_purge(do_recursive=True)
