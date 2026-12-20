import bpy, math
from mathutils import Vector
from math import sin, cos, pi, radians

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)

def mat(name, color, metallic, roughness, coat=.4):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    p=m.node_tree.nodes.get("Principled BSDF")
    p.inputs["Base Color"].default_value=(*color,1)
    p.inputs["Metallic"].default_value=metallic
    p.inputs["Roughness"].default_value=roughness
    p.inputs["Coat Weight"].default_value=coat
    p.inputs["Coat Roughness"].default_value=.2
    return m

champagne=mat("Satin champagne titanium",(.34,.29,.21),.84,.29,.42)
platinum=mat("Soft platinum edge",(.68,.64,.53),.86,.2,.48)
citron=mat("Anodised citron filament",(.56,.82,.28),.7,.18,.55)
graphite=mat("Dark titanium",(.07,.085,.07),.78,.27,.3)

root=bpy.data.objects.new("SIGNATURE / interlaced kinetic knot",None)
bpy.context.collection.objects.link(root)

# One continuous trefoil-like torus-knot body, not stacked primitive rings.
N, M = 360, 24
R, r = .98, .52
centres=[]
for i in range(N):
    t=2*pi*i/N
    centres.append(Vector(((R+r*cos(3*t))*cos(2*t),(R+r*cos(3*t))*sin(2*t),r*sin(3*t)*1.12)))
frames=[]
for i,c in enumerate(centres):
    tangent=(centres[(i+1)%N]-centres[(i-1)%N]).normalized()
    radial=Vector((c.x,c.y,c.z*.42))
    normal=radial - tangent*radial.dot(tangent)
    if normal.length < .001: normal=Vector((0,0,1))-tangent*tangent.z
    normal.normalize()
    binormal=tangent.cross(normal).normalized()
    frames.append((tangent,normal,binormal))

verts=[]
for i,c in enumerate(centres):
    tangent,normal,binormal=frames[i]
    for j in range(M):
        a=2*pi*j/M
        v=c + normal*(.285*cos(a)) + binormal*(.078*sin(a))
        verts.append(tuple(v))
faces=[]
for i in range(N):
    ni=(i+1)%N
    for j in range(M):
        nj=(j+1)%M
        faces.append((i*M+j,ni*M+j,ni*M+nj,i*M+nj))
mesh=bpy.data.meshes.new("Trefoil ribbon tube mesh")
mesh.from_pydata(verts,[],faces); mesh.materials.append(champagne); mesh.update()
body=bpy.data.objects.new("01 / continuous interlaced body",mesh)
bpy.context.collection.objects.link(body); body.parent=root
for p in mesh.polygons:p.use_smooth=True
sub=body.modifiers.new("Silhouette refinement","SUBSURF"); sub.levels=1; sub.render_levels=2
normal_mod=body.modifiers.new("Weighted reflection normals","WEIGHTED_NORMAL")

# Fine citron inlay follows the visible outer shoulder of the continuous body.
inlay=[]
for i,c in enumerate(centres):
    tangent,n,b=frames[i]
    inlay.append(tuple(c+n*.264+b*.018))
cu=bpy.data.curves.new("Citron filament","CURVE"); cu.dimensions="3D"; cu.resolution_u=2
cu.bevel_depth=.012; cu.bevel_resolution=4
sp=cu.splines.new("POLY"); sp.points.add(len(inlay)-1)
for p,co in zip(sp.points,inlay):p.co=(*co,1)
sp.use_cyclic_u=True
line=bpy.data.objects.new("02 / citron inlay",cu); bpy.context.collection.objects.link(line); cu.materials.append(citron); line.parent=root

# A restrained partial orbit provides depth without becoming a second focal object.
orbit=[]
for k in range(220):
    t=-.30*pi+1.62*pi*k/219
    orbit.append((1.86*cos(t),.10*sin(2*t),1.42*sin(t)))
oc=bpy.data.curves.new("Floating orbit","CURVE"); oc.dimensions="3D"; oc.resolution_u=2
oc.bevel_depth=.007; oc.bevel_resolution=3
os=oc.splines.new("POLY"); os.points.add(len(orbit)-1)
for p,co in zip(os.points,orbit):p.co=(*co,1)
orbit_obj=bpy.data.objects.new("03 / floating orbit",oc); bpy.context.collection.objects.link(orbit_obj); oc.materials.append(platinum); orbit_obj.parent=root

root.rotation_euler=(radians(-7),radians(12),radians(-10))
root.scale=(1,1,1)

# Camera: lower three-quarter angle to reveal the crossings and actual depth.
bpy.ops.object.camera_add(location=(4.7,-6.2,3.2))
cam=bpy.context.object; cam.rotation_euler=(Vector((0,0,0))-cam.location).to_track_quat("-Z","Y").to_euler()
cam.data.lens=55; bpy.context.scene.camera=cam

def area(name,loc,power,color,size):
    bpy.ops.object.light_add(type="AREA",location=loc); o=bpy.context.object; o.name=name
    o.data.energy=power; o.data.color=color; o.data.shape="DISK"; o.data.size=size
    o.rotation_euler=(Vector((0,0,0))-o.location).to_track_quat("-Z","Y").to_euler()
area("Warm key", (2.8,3.8,4.5), 1250, (1,.78,.54), 3.8)
area("Soft silver fill", (-4,1.5,2.4), 1050, (.78,.86,1), 3.4)
area("Citron rim", (1,-3.2,2.2), 950, (.72,1,.4), 2.4)
area("Top strip", (-.5,2.5,-2), 600, (1,.9,.74), 3.0)

scene=bpy.context.scene
scene.render.engine="BLENDER_EEVEE"; scene.eevee.taa_render_samples=112
scene.render.resolution_x=960; scene.render.resolution_y=960; scene.render.resolution_percentage=100
scene.render.image_settings.file_format="PNG"
scene.render.filepath=r"C:\\Users\\sayem\\Projects\\portfolio\\public\\models\\signature-preview.png"
scene.world.use_nodes=True
scene.world.node_tree.nodes["Background"].inputs["Color"].default_value=(.012,.016,.013,1)
scene.world.node_tree.nodes["Background"].inputs["Strength"].default_value=.22
bpy.ops.render.render(write_still=True)

bpy.ops.object.select_all(action="DESELECT")
for o in list(root.children)+[root]:o.select_set(True)
bpy.context.view_layer.objects.active=root
out=r"C:\\Users\\sayem\\Projects\\portfolio\\public\\models\\signature-sculpture.glb"
bpy.ops.export_scene.gltf(filepath=out,export_format="GLB",use_selection=True,export_apply=True,export_materials="EXPORT")
print("EXPORTED",out,"BODY_VERTICES",len(mesh.vertices),"BODY_FACES",len(mesh.polygons))
