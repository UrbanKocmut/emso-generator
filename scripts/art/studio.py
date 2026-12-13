"""Build the miniature Delavnica props in Blender. See README for the render commands."""
from pathlib import Path
from math import sin, cos, pi, tau, radians
import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'scripts' / 'art' / 'output'
FRAMES = 42
scene = bpy.context.scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scene.render.engine = 'CYCLES'
scene.render.film_transparent = True
scene.render.use_persistent_data = True
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.fps = 24
scene.frame_end = FRAMES
scene.cycles.max_bounces = 5
scene.cycles.use_denoising = True
scene.cycles.use_adaptive_sampling = False
scene.cycles.sample_clamp_indirect = 4
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Very High Contrast'
scene.view_settings.exposure = -0.5
prefs = bpy.context.preferences.addons['cycles'].preferences
for backend in ('OPTIX', 'HIP', 'METAL', 'CUDA'):
    try:
        devices = prefs.get_devices_for_type(backend)
        if any(d.type == backend for d in devices):
            prefs.compute_device_type = backend
            for device in devices:
                device.use = device.type == backend
            scene.cycles.device = 'GPU'
            break
    except TypeError:
        pass

bpy.ops.object.camera_add(location=(0, 0, 12))
camera = scene.camera = bpy.context.object
camera.data.type = 'ORTHO'
world = scene.world
world.use_nodes = True
nodes = world.node_tree.nodes
studio = nodes.new('ShaderNodeTexEnvironment')
studio.image = bpy.data.images.load(str(Path(bpy.utils.resource_path('LOCAL')) /
    'datafiles/studiolights/world/studio.exr'))
world.node_tree.links.new(studio.outputs[0], nodes['Background'].inputs[0])
nodes['Background'].inputs[1].default_value = 0.45

def lamp(pos, size, power, color, aspect=1):
    bpy.ops.object.light_add(type='AREA', location=pos)
    light = bpy.context.object
    light.rotation_euler = (-Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    light.data.shape = 'RECTANGLE'
    light.data.size, light.data.size_y = size, size * aspect
    light.data.energy = power
    light.data.color = color

lamp((-4, 6, 6), 4, 780, (1, .9, .8), .62)
lamp((4, 1, 4), 2, 235, (.78, .89, 1), 2)
lamp((2, 5, -3), 3, 1100, (.93, .95, 1), .6)
lamp((-5, -1, -2), 1.6, 640, (.57, .68, 1), 2.3)
lamp((0, -4, 1), 3, 85, (1, .54, .77), .3)

def enamel(hexcode, metal=0, rough=.26, coat=.35):
    m = bpy.data.materials.new(hexcode)
    m.use_nodes = True
    m.use_fake_user = True
    s = m.node_tree.nodes['Principled BSDF'].inputs
    s['Base Color'].default_value = [pow(int(hexcode[i:i+2],16)/255, 2.2) for i in (0,2,4)] + [1]
    m.diffuse_color = s['Base Color'].default_value
    s['Metallic'].default_value = metal
    s['Roughness'].default_value = rough
    s['Coat Weight'].default_value = coat
    s['Coat Roughness'].default_value = .17
    return m

white = enamel('fffaff', .08)
ice = enamel('c8e7ff', .22)
navy = enamel('182150', .17)
ink = enamel('10102a', .25)
violet = enamel('7839fa', .27)
lilac = enamel('bc90ff', .26)
blue = enamel('2663ff', .19)
cyan = enamel('00daff', .28)
mint = enamel('00f8ab', .18)
pine = enamel('009586', .3)
gold = enamel('ffa213', .62, .22)
lemon = enamel('ffbc08', .45, .2)
amber = enamel('f77000', .52)
red = enamel('fc1639', .18)
coral = enamel('ff4124')
pink = enamel('ff80b8', .06)
rose = enamel('fa247c', .23)
metal = enamel('ced7ff', .82, .18)
tracks = []

def orient(obj, degrees):
    obj.rotation_euler = tuple(map(radians, degrees))
    return obj

def group(parent=None, pos=(0,0,0), rot=(0,0,0), name='Pivot'):
    node = bpy.data.objects.new(name, None)
    scene.collection.objects.link(node)
    node.parent, node.location = parent, pos
    return orient(node, rot)

def finish(obj, parent, pos, mat, bevel=0):
    obj.parent, obj.location = parent, pos
    obj.data.materials.append(mat)
    if obj.type == 'MESH':
        for face in obj.data.polygons:
            face.use_smooth = True
        if bevel:
            edge = obj.modifiers.new('Soft edges', 'BEVEL')
            edge.width = bevel
            edge.segments = 6
            edge.harden_normals = True
            obj.modifiers.new('Flat faces', 'WEIGHTED_NORMAL')
    return obj

def ball(parent, pos, size, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=28)
    obj = finish(bpy.context.object, parent, pos, mat)
    obj.scale = (size,)*3 if isinstance(size, (int,float)) else size
    return obj

def disc(parent, pos, radius, depth, mat, bevel=.035):
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=radius, depth=depth)
    return finish(bpy.context.object, parent, pos, mat, min(bevel,depth*.49))

def ring(parent, pos, radius, width, mat):
    bpy.ops.mesh.primitive_torus_add(major_radius=radius, minor_radius=width, major_segments=80, minor_segments=20)
    return finish(bpy.context.object, parent, pos, mat)

def shape(parent, pos, points, depth, mat, bevel=.04):
    # All extrusions face +Z, including concave curves and round-ended plates.
    n = len(points)
    if sum(x*points[(i+1)%n][1]-y*points[(i+1)%n][0] for i,(x,y) in enumerate(points)) < 0:
        points = list(reversed(points))
    verts = [(x,y,z) for z in (-depth/2,depth/2) for x,y in points]
    faces = [list(reversed(range(n))), list(range(n,2*n))]
    faces += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    mesh = bpy.data.meshes.new('Profile')
    mesh.from_pydata(verts, [], faces)
    obj = bpy.data.objects.new('Enamel', mesh)
    scene.collection.objects.link(obj)
    return finish(obj, parent, pos, mat, min(bevel,depth*.48))

def plate(parent, pos, size, radius, mat, bevel=.04):
    w,h,d = size
    r = min(radius, w*.499, h*.499)
    profile = []
    for i,(x,y) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
        for k in range(13):
            a = (i+k/12)*pi/2
            profile.append((x*(w/2-r)+cos(a)*r, y*(h/2-r)+sin(a)*r))
    return shape(parent, pos, profile, d, mat, min(bevel, r*.98))

def line(parent, points, width, mat, caps=True):
    path = bpy.data.curves.new('Stroke', 'CURVE')
    path.dimensions = '3D'
    path.resolution_u = 3
    path.bevel_resolution = 6
    path.bevel_depth = width
    path.use_fill_caps = True
    spline = path.splines.new('POLY')
    spline.points.add(len(points)-1)
    for vertex, coord in zip(spline.points, points):
        vertex.co = (*coord, 1)
    stroke = bpy.data.objects.new('Stroke', path)
    scene.collection.objects.link(stroke)
    if caps:
        for tip in (points[0],points[-1]):
            ball(parent, tip, width, mat)
    return finish(stroke, parent, (0,0,0), mat)

def text(parent, pos, body, size, mat, weight=.01, depth=.015):
    bpy.ops.object.text_add()
    obj = bpy.context.object
    obj.data.body, obj.data.size = body, size
    obj.data.align_x = obj.data.align_y = 'CENTER'
    obj.data.extrude, obj.data.bevel_depth = depth, weight
    obj.data.bevel_resolution = 4
    obj.data.resolution_u = 16
    return finish(obj, parent, pos, mat)

def animate(obj, fn):
    # Curves supply offsets in object space. Sample to real keyframes for editable .blend files.
    tracks.append((obj, obj.location.copy(), obj.rotation_euler.copy(), obj.scale.copy(), fn))
    return obj

def rig(rot, span, pos=(0,0,0)):
    camera.data.ortho_scale = span
    root = group(pos=pos, rot=rot, name='Turntable')
    return animate(root, lambda t: ((0, .07*sin(t*tau), 0), (6*sin(t*tau), 13*sin(t*tau), -5*sin(t*tau))))

def pulse(t, center, width):
    return cos(min(1, abs(t-center)/width)*pi/2)**2

def ease(t):
    return .5-.5*cos(pi*max(0,min(1,t)))

def spark(parent, pos, radius, mat=lemon):
    pts = []
    for k in range(4):
        for i in range(15):
            f = i/15
            x,y = (1-f)**2+.21*f*(1-f), f*f+.21*f*(1-f)
            for _ in range(k):
                x,y = -y,x
            pts.append((radius*x,radius*y))
    return shape(parent, pos, pts, radius*.52, mat, radius*.112)

def emblem():
    r = rig((-9,-15,-9),4.95,(-.04,0,0))
    mark = group(r)
    # Tilted, sculpted D, with a matching golden four-point star in its counter.
    for z, color, size, bevel in [(-.22, blue, 4.64,.17),(.04, white, 4.56,.14),(.19,violet,4.35,.13)]:
        letter = text(mark,(-.14,0,z),'D',size,color,bevel,.14)
        letter.data.shear = .18
    gem = spark(mark,(.36,.06,.85),1.15)
    animate(gem, lambda t: ((0,0,.24*pulse(t,.57,.37)), (0, 360*ease((t-.18)/.62), 90*ease(t)), 1+.17*sin(t*tau)))
    for i,(x,y,s) in enumerate([(1.45,1.36,.42),(-1.54,-1.23,.29)]):
        animate(spark(r,(x,y,.6),s), lambda t, i=i: ((0,0,0),(0,0,180*ease(t)),1+.28*sin(t*tau*(2+i))))
    animate(mark, lambda t: ((0,0,0),(0,360*ease(t/.94),-8*sin(t*tau))))

def badge():
    r = rig((-15,-23,14),4.75)
    plate(r,(0,0,-.17),(4,2.77,.36),.41,violet,.13)
    plate(r,(0,0,.025),(3.99,2.77,.26),.41,ice,.11)
    plate(r,(0,0,.135),(3.91,2.69,.13),.38,white,.06)
    plate(r,(-.95,.01,.23),(1.48,1.85,.13),.29,lilac,.06)
    face = group(r,(-.96,.07,.29))
    ball(face,(0,.24,0),(.386,.4,.28),violet)
    ball(face,(0,-.51,0),(.587,.354,.24),violet)
    animate(face,lambda t: ((0,.17*pulse(t,.4,.22),0),(0,-30*sin(t*tau),0)))
    for i,(y,w,paint) in enumerate([(.66,1.57,violet),(.23,1.12,lilac),(-.19,1.35,lilac)]):
        bar = plate(r,(.12+w/2,y,.234),(w,.21,.115),.102,paint)
        animate(bar,lambda t,i=i: ((0,0,.14*pulse(t,.25+i*.12,.17)),(0,0,0)))
    for i in range(10):
        plate(r,(-1.54+.134*i,-1.1,.209),(.055+.027*(i%3),.19,.06),.016,navy)
    check = group(r,(1.28,-.83,.54),(-4,15,-9))
    disc(check,(0,0,0),.7,.32,pine,.11)
    disc(check,(0,0,.13),.69,.18,mint,.086)
    line(check,[(-.33,.015,.25),(-.105,-.2,.25),(.32,.23,.25)],.108,white)
    animate(check,lambda t: ((0,.32*pulse(t,.67,.29),.3*pulse(t,.67,.31)),(0,360*ease((t-.34)/.6),0)))

def coin(parent, pos, radius, rot, symbol='€'):
    node = group(parent,pos,rot,'Mint')
    disc(node,(0,0,0),radius,.19,amber,.046)
    for z in (-.08,.08):
        disc(node,(0,0,z),radius,.07,gold)
        ring(node,(0,0,z*1.45),radius*.867,.04,lemon)
    text(node,(0,.01,.129),symbol,radius*1.66,lemon,.018)
    return node

def calculator():
    r = rig((-20,-20,11),5,(-.29,-.06,0))
    plate(r,(0,0,-.17),(2.84,3.54,.48),.43,coral,.17)
    plate(r,(0,0,.09),(2.87,3.54,.45),.43,lemon,.16)
    plate(r,(0,1.01,.31),(2.37,1,.13),.18,amber,.056)
    plate(r,(0,1.01,.365),(2.28,.89,.1),.16,navy,.045)
    text(r,(-.16,.99,.42),'123.4',.56,white,.006,.008)
    for i, val in enumerate(['7','8','9','4','5','6','1','2','3']):
        x,y = -.86+i%3*.57, .155-i//3*.62
        cap = group(r,(x,y,.423))
        plate(cap,(0,0,0),(.49,.53,.27),.144,white,.092)
        text(cap,(0,-.01,.141),val,.33,navy,.007,.004)
        animate(cap, lambda t,i=i: ((0,0,-.103*pulse(t,.19+i*.079,.092)),(0,0,0)))
    for i,(y,h,color,val) in enumerate([(.155,.53,navy,'+'),(-.78,1.15,coral,'=')]):
        cap = group(r,(.87,y,.423))
        plate(cap,(0,0,0),(.542,h,.27),.15,color,.1)
        text(cap,(0,y*.05,.141),val,.557,white,.014,.006)
        animate(cap, lambda t,i=i: ((0,0,-.142*pulse(t,.55+i*.28,.14)),(0,0,0)))
    floating = coin(r,(1.48,1.06,.87),.72,(-8,-11,-18),'%')
    animate(floating, lambda t: ((-.13*sin(t*tau),.24*sin(t*tau),0),(0,360*ease(t),0)))

def lock():
    r = rig((-10,-22,-12),4.86,(.01,-.2,0))
    arch = group(r,(-.85,.56,-.1))
    shackle = [(0,-.45,0)] + [(.85-.85*cos(i*pi/40), .365+.85*sin(i*pi/40), 0) for i in range(41)] + [(1.7,-.20,0)]
    line(arch,shackle,.228,metal)
    animate(arch,lambda t: ((0,.45*pulse(t,.5,.5),0),(0,68*pulse(t,.5,.33),0)))
    plate(r,(0,-.55,0),(3.02,2.38,1.03),.44,amber,.265)
    plate(r,(0,-.55,.137),(3.06,2.39,.9),.435,lemon,.28)
    disc(r,(0,-.43,.59),.34,.08,amber)
    disc(r,(0,-.43,.625),.3,.07,ink)
    shape(r,(0,-.86,.63),[(-.1,.29),(.1,.29),(.21,-.3),(-.21,-.3)],.06,ink)
    seal = group(r,(1.3,-1.07,.88),(7,12,6))
    shield = [(0,.9),(.79,.62),(.72,-.13),(.59,-.41),(0,-.91),(-.59,-.41),(-.72,-.13),(-.79,.62)]
    shape(seal,(0,0,0),shield,.34,pine,.12)
    shape(seal,(0,0,.14),[(x*.922,y*.932) for x,y in shield],.245,mint,.09)
    line(seal,[(-.33,.047,.294),(-.097,-.162,.294),(.336,.277,.294)],.112,white)
    animate(seal,lambda t: ((0,.24*pulse(t,.68,.26),.1*sin(t*pi)),(0,0,-21*sin(t*tau)),1-.19*pulse(t,.45,.28)))

def braces():
    r = rig((-11,-16,10),5.95,(.02,.16,0))
    for sign in (-1,1):
        parent = group(r,(1.72*sign,0,0),(0,-sign*12,0))
        glyph = text(parent,(0,0,0),'}' if sign==1 else '{',3.69,white,.096,.244)
        glyph.scale.x = 1.4
        animate(parent,lambda t,s=sign: ((s*.205*(pulse(t,.24,.21)-pulse(t,.68,.17)),0,0),(0,0,s*7*sin(t*tau))))
    core = group(r,rot=(27,-29,3))
    plate(core,(0,0,0),(1.38,1.38,1.38),.262,cyan,.247)
    for i,(pos,rot) in enumerate([((0,0,.695),(0,0,0)),((.695,0,0),(0,90,0)),((0,.695,0),(-90,0,0))]):
        face = group(core,pos,rot)
        for x in range(i+1):
            disc(face,((x-i/2)*.294,(x-i/2)*.294,0),.128,.074,white)
    animate(core,lambda t: ((0,.25*sin(t*tau),0),(0,360*ease(t),0)))
    for i,(x,y,z,paint) in enumerate([(.55,1.34,.4,lemon),(-.76,-1.16,.52,lilac)]):
        box = orient(plate(r,(x,y,z),(.46,.46,.46),.095,paint,.089), (32,-18,-27))
        animate(box,lambda t,i=i: ((.26*sin(t*tau),(-1)**i*.2*sin(t*tau),0),(360*ease(t),0,90*ease(t))))

def pig():
    r = rig((12,-29,-6),5.24,(-.04,-.44,0))
    bank = group(r)
    ball(bank,(0,0,0),(1.66,1.29,1.4),pink)
    plate(group(bank,(0,1.27,0),(90,0,0)),(0,0,0),(1.14,.176,.05),.085,rose)
    plate(group(bank,(0,1.275,0),(90,0,0)),(0,0,0),(.99,.1,.062),.045,navy)
    for sign in (-1,1):
        ear = group(bank,(sign*.99,.88,.558),(0,0,-sign*27))
        shape(ear,(0,0,0),[(-.5,-.29),(-.29,.34),(0,.7),(.31,.36),(.45,-.29)],.389,pink,.183)
        shape(ear,(0,.04,.176),[(-.31,-.23),(0,.41),(.31,-.23)],.12,rose,.057)
        animate(ear,lambda t,s=sign: ((0,0,0),(0,0,s*24*pulse(t,.61,.12))))
        for z in (-.69,.67):
            plate(bank,(sign*.84,-1,z),(.601,.74,.545),.223,rose,.2)
        eye = ball(bank,(sign*.623,.342,1.195),(.123,.167,.105),ink)
        ball(eye,(-.22,.344,.86),.25,white)
        ball(bank,(sign*.944,-.014,1.116),(.252,.14,.088),rose)
    ball(bank,(0,-.108,1.392),(.688,.498,.343),rose)
    ball(bank,(0,-.093,1.464),(.644,.449,.334),pink)
    for sign in (-1,1):
        ball(bank,(sign*.227,-.086,1.795),(.099,.156,.044),rose)
    line(bank,[(1.45,0,-.27)]+[(1.783+.24*cos(a*.16),.187+.24*sin(a*.16),-.27+a*.008) for a in range(-16,30)],.085,rose)
    animate(bank,lambda t: ((0,-.09*pulse(t,.55,.09)+.14*pulse(t,.68,.12),0),(0,0,5*pulse(t,.67,.15))))
    slot = coin(r,(0,1.995,.03),.668,(-10,6,9))
    animate(slot,lambda t: ((0,.21*pulse(t,.22,.21)-1.44*pulse(t,.565,.272),0),(0,360*ease(t/.45),0)))

def sheets():
    r = rig((-16,-21,8),5.24,(.02,.04,0))
    for i, paper in [(2,lilac),(1,ice),(0,white)]:
        sheet = group(r,(-.025*i,0,-.344*i),(0,0,i*10))
        animate(sheet,lambda t,i=i: ((-.153*i*pulse(t,.47,.42),.097*i*sin(t*tau),0),(0,0,i*8*pulse(t,.49,.33))))
        if i:
            plate(sheet,(0,0,0),(2.87,3.55,.29),.234,paper,.117)
            continue
        shape(sheet,(0,0,0),[(-1.43,-1.78),(-1.43,1.78),(.48,1.78),(1.43,.83),(1.43,-1.78)],.287,paper,.136)
        shape(sheet,(0,0,.197),[(.448,1.765),(.448,.78),(1.431,.78)],.223,ice,.1)
        for k,w in enumerate([1.13,1.13,1.61]):
            plate(sheet,(-1+w/2,1.154-.37*k,.159),(w,.168,.088),.08,lilac)
    label = group(r,(.24,-.645,.48),(1,4,0))
    plate(label,(0,0,0),(3.16,1.422,.488),.28,red,.141)
    text(label,(0,-.016,.246),'PDF',1.148,white,.025,.048)
    animate(label,lambda t: ((0,.19*sin(t*tau),.22*pulse(t,.67,.26)),(0,0,-8*sin(t*tau)),1+.085*pulse(t,.7,.2)))

def tags():
    r = rig((-13,-17,9),5.92)
    for sign,mat in [(-1,mint),(1,cyan)]:
        angle = group(r,(sign*1.78,0,0),(0,-sign*12,0))
        animate(angle,lambda t,s=sign: ((-.45*s*pulse(t,.52,.33),0,0),(0,0,360*ease((t-.05)/.85)*s)))
        vertices = [(-.59,1.34),(-.95,.9),(.053,0),(-.95,-.9),(-.59,-1.34),(.94,0)]
        shape(angle,(0,0,0),[(x*sign,y) for x,y in vertices],.696,mat,.192)
    slash = orient(plate(r,(0,0,.283),(.66,3.91,.73),.314,lemon,.239),(0,0,-21))
    animate(slash,lambda t: ((0,0,.57*pulse(t,.476,.32)),(180*ease(t),0,0)))

def key():
    r = rig((-13,-21,37),5.42,(-.11,-.16,0))
    blade = group(r)
    shape(blade,(0,0,0),[(-2.51,.366),(.64,.366),(.64,-.395),(-.72,-.395),(-.72,-.798),(-1.21,-.798),(-1.21,-.39),
                        (-1.5,-.39),(-1.5,-.94),(-1.991,-.94),(-1.991,-.398),(-2.51,-.398)],.641,gold,.128)
    plate(blade,(-1.105,.122,.342),(2.333,.128,.09),.058,lemon)
    disc(blade,(1.02,0,0),1.288,.76,gold,.174)
    disc(blade,(1.02,0,.36),1.13,.185,lemon,.09)
    disc(blade,(1.02,0,.436),.904,.13,violet,.061)
    plus = group(blade,(1.02,0,.571),(0,0,-38))
    for turn in (0,90):
        orient(plate(plus,(0,0,.008*bool(turn)),(.356,1.32,.236),.141,white,.092),(0,0,turn))
    animate(plus,lambda t: ((0,0,.2*pulse(t,.67,.223)),(0,0,180*ease(t))))
    animate(blade,lambda t: ((.21*sin(t*tau),0,0),(360*ease((t-.135)/.75),0,0)))
    for i,(x,y) in enumerate([(.1,1.346),(2.047,-1.174)]):
        animate(spark(r,(x,y,.6),.332,white), lambda t,i=i: ((0,0,0),(0,0,180*ease(t)),1+.32*sin(t*tau*(2+i))))

def photo():
    r = rig((-16,21,-12),5.64,(.02,-.025,0))
    second = group(r,(-.306,.21,-.496),(0,0,27))
    plate(second,(0,0,0),(3.337,3.11,.34),.337,lemon,.121)
    plate(second,(0,0,.137),(2.924,2.658,.129),.196,coral)
    animate(second,lambda t: ((-.246*pulse(t,.54,.39),.28*pulse(t,.51,.38),0),(0,0,13*sin(t*tau))))
    pic = group(r,(.21,-.12,0))
    animate(pic,lambda t: ((.15*sin(t*tau),0,.41*pulse(t,.38,.26)),(0,0,9*sin(t*tau)),1-.211*pulse(t,.51,.27)))
    plate(pic,(0,0,0),(3.538,3.192,.485),.377,white,.17)
    plate(pic,(0,.095,.241),(3,.094+2.35,.124),.186,cyan,.054)
    sun = disc(pic,(-.79,.65,.378),.412,.231,lemon,.109)
    animate(sun,lambda t: ((0,-.7*pulse(t,.39,.244),0),(0,0,0)))
    shape(pic,(0,0,.364),[(-1.5,-1.13),(-1.5,-.484),(-.731,.218),(.477,-1.13)],.138,pine,.062)
    shape(pic,(0,0,.507),[(-1.31,-1.13),(.501,.676),(1.505,-.26),(1.505,-1.13)],.266,enamel('41d83b',.0,.38,.04),.12)
    arrows = group(r,(1.282,-1.17,.878),(0,-17,8))
    disc(arrows,(0,0,0),.742,.34,blue,.14)
    for i in [-1,1]:
        corner = group(arrows,(0,0,.158),(0,0,0 if i<0 else 180))
        line(corner,[(-.33,.02,0),(-.33,.343,0),(-.018,.343,0)],.084,white)
        line(corner,[(-.32,.33,0),(-.006,.007,0)],.083,white)
        animate(corner,lambda t,i=i: ((.118*i*sin(t*tau),-.118*i*sin(t*tau),0),(0,0,0)))

def cup():
    r = rig((-10,-14,8),4.87,(0,.01,0))
    for sign in (-1,1):
        ring(r,(sign*1.135,.69,-.16),.728,.165,gold)
    plate(r,(0,-1.658,0),(2.338,.693,1.76),.312,violet,.169)
    plate(r,(0,-1.643,.878),(1.508,.407,.124),.087,lemon,.041)
    for y,rad,d in [(-1.213,.878,.241),(-.767,.284,.821),(-.67,.448,.228),(-.396,.455,.338)]:
        orient(disc(r,(0,y,0),rad,d,gold,.12),(-90,0,0))
    ball(r,(0,.758,0),(1.332,1.246,1.289),gold)
    orient(disc(r,(0,1.2,0),1.337,1.094,gold,.14),(-90,0,0))
    orient(ring(r,(0,1.733,0),1.301,.116,lemon),(-90,0,0))
    orient(disc(r,(0,1.759,0),1.247,.067,amber),(-90,0,0))
    medal = spark(r,(0,.868,1.335),.817,white)
    animate(medal,lambda t: ((0,0,0),(0,0,270*ease(t)),1+.23*sin(t*tau)))
