import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import {
    Sphere,
    Points,
    PointMaterial,
    MeshDistortMaterial,
    Float,
    Grid
} from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';
// @ts-ignore
import { Group } from 'three';
import { useLocation } from 'react-router-dom';

function Stars(props: any) {
    const ref = useRef<any>();
    // @ts-ignore
    const [sphere] = useState(() => random.inSphere(new Float32Array(8000), { radius: 2 }));

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 15;
            ref.current.rotation.y -= delta / 20;
        }
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#fbbf24" // Amber Gold
                    size={0.003}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
}

export function SecurityScene() {
    const globeRef = useRef<Group>(null);
    const outerRef = useRef<Group>(null);
    const location = useLocation();
    const [targetScale, setTargetScale] = useState(1);
    const [targetColor, setTargetColor] = useState("#f59e0b"); // Base Gold

    useEffect(() => {
        switch (location.pathname) {
            case '/services':
                setTargetScale(0.8); // Smaller, more focused
                setTargetColor("#d97706"); // Deeper gold
                break;
            case '/contact':
                setTargetScale(1.2);
                setTargetColor("#fcd34d"); // Bright Gold
                break;
            default:
                setTargetScale(1);
                setTargetColor("#f59e0b");
        }
    }, [location]);

    useFrame(({ clock, mouse }) => {
        // Smooth transitions
        if (globeRef.current) {
            globeRef.current.scale.lerp({ x: targetScale, y: targetScale, z: targetScale } as any, 0.05);

            globeRef.current.rotation.y = clock.getElapsedTime() * 0.15;
            // Interactive tilt
            globeRef.current.rotation.x = -mouse.y * 0.3;
            globeRef.current.rotation.z = mouse.x * 0.1;
        }
        if (outerRef.current) {
            outerRef.current.rotation.y = clock.getElapsedTime() * 0.05;
        }
    });

    return (
        <group>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={2} color="#bae6fd" />
            <pointLight position={[-10, -10, -5]} color={targetColor} intensity={5} />

            {/* Holographic Ground Grid */}
            <Grid
                infiniteGrid
                fadeDistance={20}
                fadeStrength={5}
                sectionSize={1.5}
                sectionColor={targetColor}
                sectionThickness={1.5}
                cellSize={0.5}
                cellColor={targetColor}
                cellThickness={0.8}
                position={[0, -2.5, 0]}
            />

            {/* Central Tech Globe */}
            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                <group ref={globeRef}>
                    <Sphere args={[1, 64, 64]}>
                        <MeshDistortMaterial
                            color={targetColor}
                            emissive={targetColor}
                            emissiveIntensity={0.8}
                            wireframe
                            distort={0.3}
                            speed={2}
                            roughness={0.1}
                            metalness={0.9}
                        />
                    </Sphere>
                    {/* Inner core glow */}
                    <Sphere args={[0.8, 32, 32]}>
                        <meshBasicMaterial color={targetColor} transparent opacity={0.1} />
                    </Sphere>
                </group>
            </Float>

            {/* Outer Particle shell */}
            <group ref={outerRef} scale={[3, 3, 3]}>
                <Stars />
            </group>

            {/* Floating geometric security nodes */}
            <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                <mesh position={[-3, 2, -4]}>
                    <octahedronGeometry args={[0.3]} />
                    <meshStandardMaterial color={targetColor} emissive={targetColor} emissiveIntensity={2} wireframe />
                </mesh>
            </Float>

            <Float speed={2.5} rotationIntensity={2} floatIntensity={0.5}>
                <mesh position={[3, -1, -3]}>
                    <tetrahedronGeometry args={[0.25]} />
                    <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={2} wireframe />
                </mesh>
            </Float>

            <Float speed={1.2} rotationIntensity={0.5} floatIntensity={2}>
                <mesh position={[-2, -3, -5]}>
                    <torusGeometry args={[0.4, 0.05, 16, 32]} />
                    <meshStandardMaterial color={targetColor} emissive={targetColor} emissiveIntensity={1} wireframe />
                </mesh>
            </Float>
        </group>
    );
}
