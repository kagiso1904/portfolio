import {Suspense,useEffect,useRef,useState} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Float,MeshDistortMaterial,Stars} from '@react-three/drei'
import * as THREE from 'three'
function Object3D({reduced}:{reduced:boolean}){
const mesh=useRef<THREE.Mesh>(null);const {pointer}=useThree()
useFrame((_,dt)=>{if(!mesh.current||reduced)return;mesh.current.rotation.y+=dt*.25;mesh.current.rotation.x=THREE.MathUtils.lerp(mesh.current.rotation.x,pointer.y*.3,.025);mesh.current.rotation.z=THREE.MathUtils.lerp(mesh.current.rotation.z,pointer.x*.25,.025)})
return <Float speed={reduced?0:1.2} rotationIntensity={reduced?0:.09} floatIntensity={reduced?0:.2}><mesh ref={mesh} scale={1.19}><torusKnotGeometry args={[1,.31,240,32,2,3]}/><MeshDistortMaterial color="#a8c8a0" metalness={.94} roughness={.14} clearcoat={1} clearcoatRoughness={.12} distort={reduced?0:.1} speed={1.5}/></mesh><mesh rotation={[1.1,0,.2]}><torusGeometry args={[1.8,.01,12,140]}/><meshBasicMaterial color="#d4ff3f" transparent opacity={.35}/></mesh></Float>
}
export default function Scene({reduced}:{reduced:boolean}){
const [supported,setSupported]=useState(false)
useEffect(()=>setSupported(!!document.createElement('canvas').getContext('webgl2')),[])
if(!supported)return <div className="scene-fallback" aria-label="Decorative KM monogram">KM.</div>
return <div className="scene" role="img" aria-label="Interactive metallic abstract sculpture"><Suspense fallback={<div className="scene-fallback">KM.</div>}><Canvas dpr={[1,1.5]} camera={{position:[0,0,5.4],fov:48}} gl={{antialias:true,alpha:true}} frameloop={reduced?'demand':'always'}><ambientLight intensity={.8}/><directionalLight position={[3,5,4]} intensity={3.5}/><pointLight position={[-4,-2,2]} intensity={15} color="#d4ff3f" distance={12}/><pointLight position={[3,-4,-3]} intensity={9} color="#8daeff" distance={12}/><Stars radius={45} depth={20} count={300} factor={2.5} fade speed={reduced?0:.1}/><Object3D reduced={reduced}/></Canvas></Suspense></div>
}
