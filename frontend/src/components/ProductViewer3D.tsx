import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF, Center } from '@react-three/drei';

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={[8.5, 8.5, 8.5]} />;
}

export const ProductViewer3D = ({ modelUrl }: { modelUrl: string }) => {
  return (
    <div className="w-full h-[500px] lg:h-[550px] cursor-grab active:cursor-grabbing">
      <Canvas shadows camera={{ position: [0, 1, 10], fov: 45 }}>
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6} adjustCamera={false} contactShadow={{ opacity: 0.7, blur: 2 }}>
            <Center top>
              <Model url={modelUrl} />
            </Center>
          </Stage>
        </Suspense>
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={2}
          makeDefault
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
};
