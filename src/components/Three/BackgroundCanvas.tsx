import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { SecurityScene } from './SecurityScene';

export function BackgroundCanvas() {
    return (
        <div className="fixed inset-0 -z-10 bg-dark-900">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <Suspense fallback={null}>
                    <SecurityScene />
                </Suspense>
            </Canvas>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-900/50 to-dark-900 pointer-events-none" />
        </div>
    );
}
