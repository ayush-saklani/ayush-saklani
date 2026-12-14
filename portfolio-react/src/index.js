import React from 'react';
import ReactDOM from "react-dom/client";
import App from './app/App';
import './index.css';
import SplashCursor from './effects/SplashCursor';
import Particles from './effects/Particles';
// import NeonGlyphs from './effects/NeonGlyphs';

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <>
        <div className='relative overflow-hidden z-[-1]'>
            <SplashCursor />
        </div>
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100vh",
                backgroundColor: "#0000009a", // adjust 0.4 for opacity
                zIndex: -1,
            }}
        ></div>
        <div className='h-screen w-screen absolute top-0 left-0 z-[-2] bg-black'
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                objectFit: "cover",
            }}
        >
            {/* <NeonGlyphs
                colors={["#a6f3fa", "#ea6fe0", "#6fd6f7", "#d351b6", "#5aaef0", "#40ffaa", "#4079ff", "#ffd93d"]}
                cellSize={16}
                depth={12}
                tilt={25}
                turn={0}
                perspective={60}
                sway={0.5}
                density={0.1}
                speed={0.15}
                trails={0.25}
                glow={0.75}
                scramble={0.5}
                fade={0.75}
                aberration={0.5}
                mouseInteraction
                burstOnClick
                characters="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=<>?!"
                rotation={0}
                flicker={0.5}
                brightness={1}
                variation={0}
                opacity={1}
                intro
                lightMode={false}
            /> */}
            <Particles
                particleColors={['#ffffff', '#ffffff']}
                particleCount={400}
                particleSpread={10}
                speed={0.1}
                particleBaseSize={100}
                moveParticlesOnHover={false}
                alphaParticles={false}
                disableRotation={false}
            />
        </div>
        <App />
    </>
);
