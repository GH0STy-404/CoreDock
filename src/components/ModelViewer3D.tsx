import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, Box, AlertCircle, Play, Pause } from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

type CameraPreset = 'iso' | 'front' | 'side' | 'rear';

interface ModelViewer3DProps {
  glbUrl: string;
  posterImage: string;
  alt: string;
  autoLoad?: boolean;
  compact?: boolean;
  viewportClassName?: string;
  className?: string;
}

export const ModelViewer3D: React.FC<ModelViewer3DProps> = ({
  glbUrl,
  posterImage,
  alt,
  autoLoad = true,
  compact = false,
  viewportClassName = '',
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerWrapperRef = useRef<HTMLDivElement>(null);

  const [isLoadedRequested, setIsLoadedRequested] = useState(autoLoad);
  const [progress, setProgress] = useState<number>(0);
  const [isModelReady, setIsModelReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activePreset, setActivePreset] = useState<CameraPreset>('iso');
  const [autoRotate, setAutoRotate] = useState(true);

  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelCenterRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const modelDistanceRef = useRef<number>(2.45);
  const targetCamPosRef = useRef<THREE.Vector3 | null>(null);
  const autoRotateRef = useRef<boolean>(true);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  const setCameraPreset = (preset: CameraPreset, immediate = false) => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;

    const d = modelDistanceRef.current;
    const center = modelCenterRef.current;

    let offset = new THREE.Vector3(d * 0.72, d * 0.48, d * 0.72);
    if (preset === 'front') offset = new THREE.Vector3(0, d * 0.15, d);
    if (preset === 'side') offset = new THREE.Vector3(d, d * 0.15, 0);
    if (preset === 'rear') offset = new THREE.Vector3(0, d * 0.15, -d);

    const nextPos = center.clone().add(offset);
    if (immediate) {
      camera.position.copy(nextPos);
      targetCamPosRef.current = null;
    } else {
      targetCamPosRef.current = nextPos;
    }
    controls.target.copy(center);
    controls.update();
    setActivePreset(preset);
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    const wrapper = viewerWrapperRef.current;
    if (!wrapper) return;
    try {
      if (!document.fullscreenElement) {
        await wrapper.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy; ignore gracefully.
    }
  };

  useEffect(() => {
    if (!isLoadedRequested) return;
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let isDisposed = false;

    try {
      const width = container.clientWidth || 600;
      const height = container.clientHeight || 420;

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(40, width / height, 0.05, 100);
      cameraRef.current = camera;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.enablePan = true;
      controls.minDistance = 0.8;
      controls.maxDistance = 10;
      controls.autoRotate = autoRotateRef.current;
      controls.autoRotateSpeed = 0.85;
      controls.addEventListener('start', () => {
        targetCamPosRef.current = null;
      });
      controlsRef.current = controls;

      // Studio lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
      keyLight.position.set(4, 6, 5);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xe2e8f0, 0.9);
      fillLight.position.set(-5, 3, -3);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0xf97316, 0.45);
      rimLight.position.set(0, 4, -6);
      scene.add(rimLight);

      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath('/draco/');

      const loader = new GLTFLoader();
      loader.setDRACOLoader(dracoLoader);
      loader.load(
        glbUrl,
        (gltf) => {
          if (isDisposed) return;
          const model = gltf.scene;

          // Center and normalize scale
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          const center = box.getCenter(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const scale = 1.6 / maxDim;

          model.scale.setScalar(scale);
          model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

          scene.add(model);

          modelCenterRef.current.set(0, 0, 0);
          modelDistanceRef.current = 2.45;
          setCameraPreset('iso', true);
          setIsModelReady(true);
        },
        (xhr) => {
          if (xhr.total > 0) {
            setProgress(Math.min(100, Math.round((xhr.loaded / xhr.total) * 100)));
          }
        },
        (err) => {
          console.error('GLB load error:', err);
          if (!isDisposed) {
            setError('Interactive 3D model could not be loaded on this device.');
          }
        }
      );

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w === 0 || h === 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      const animate = () => {
        if (isDisposed) return;
        animationFrameId = requestAnimationFrame(animate);
        if (targetCamPosRef.current) {
          camera.position.lerp(targetCamPosRef.current, 0.12);
          if (camera.position.distanceTo(targetCamPosRef.current) < 0.01) {
            camera.position.copy(targetCamPosRef.current);
            targetCamPosRef.current = null;
          }
        }
        controls.update();
        renderer?.render(scene, camera);
      };
      animate();

      return () => {
        isDisposed = true;
        cancelAnimationFrame(animationFrameId);
        resizeObserver.disconnect();
        dracoLoader.dispose();
        controls.dispose();
        renderer?.dispose();
      };
    } catch {
      setError('WebGL 3D viewer is unavailable in this browser. Showing product render.');
      return undefined;
    }
  }, [isLoadedRequested, glbUrl]);

  return (
    <div
      ref={viewerWrapperRef}
      className={`relative rounded-lg border border-border-glass bg-bg-surface/60 overflow-hidden flex flex-col ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none bg-bg-base' : ''
      } ${className}`}
    >
      {/* Top Bar */}
      {!compact && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-4 py-2.5 border-b border-border-primary/60 bg-bg-base/70 backdrop-blur-sm z-10">
          <div className="flex items-center gap-2">
            <Box className="w-3.5 h-3.5 text-brand-primary flex-shrink-0" />
            <span className="text-[11px] font-outfit font-semibold uppercase tracking-wider text-text-primary">
              APEX 300 — Interactive 3D
            </span>
          </div>

          {isModelReady && (
            <div className="flex flex-wrap items-center gap-1.5">
              {(['iso', 'front', 'side', 'rear'] as CameraPreset[]).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCameraPreset(preset)}
                  className={`px-2 py-1 rounded text-[10px] font-outfit uppercase tracking-wider transition-colors cursor-pointer ${
                    activePreset === preset
                      ? 'bg-brand-primary text-white'
                      : 'bg-bg-surface border border-border-primary text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {preset === 'iso' ? '3/4' : preset}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                title={autoRotate ? 'Pause rotation' : 'Auto-rotate'}
                aria-label={autoRotate ? 'Pause auto-rotation' : 'Enable auto-rotation'}
                className="p-1.5 rounded bg-bg-surface border border-border-primary text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
              >
                {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setCameraPreset('iso')}
                title="Reset view"
                aria-label="Reset 3D camera view"
                className="p-1.5 rounded bg-bg-surface border border-border-primary text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                className="p-1.5 rounded bg-bg-surface border border-border-primary text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
              >
                {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Viewport - always white background for 3D model visibility */}
      <div
        className={`relative w-full bg-white ${
          isFullscreen
            ? 'flex-grow'
            : viewportClassName || (compact ? 'h-[220px] sm:h-[260px]' : 'h-[280px] sm:h-[400px]')
        }`}
      >
        {/* Static Poster / Fallback */}
        {(!isLoadedRequested || !isModelReady || error) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-bg-base/80">
            <img
              src={posterImage}
              alt={alt}
              className="w-full h-full object-cover object-center opacity-90"
            />

            {!isLoadedRequested && !error && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 backdrop-blur-[2px] p-4 text-center">
                <button
                  type="button"
                  onClick={() => setIsLoadedRequested(true)}
                  className="px-5 py-2.5 rounded bg-brand-primary text-white font-outfit font-semibold text-xs uppercase tracking-wider shadow-orange-glow hover:bg-brand-accent transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Box className="w-4 h-4" />
                  <span>Load Interactive 3D Model</span>
                </button>
                <span className="mt-2 text-[11px] text-white/80">
                  Drag to rotate • Scroll/pinch to zoom • Right-drag to pan
                </span>
              </div>
            )}

            {isLoadedRequested && !isModelReady && !error && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm p-6 text-center">
                <div className="w-48 h-1.5 bg-white/20 rounded-full overflow-hidden mb-3">
                  <div
                    className="h-full bg-brand-primary transition-all duration-200"
                    style={{ width: `${Math.max(8, progress)}%` }}
                  />
                </div>
                <span className="text-xs font-outfit uppercase tracking-wider text-white">
                  Loading 3D Model… {progress > 0 ? `${progress}%` : ''}
                </span>
              </div>
            )}

            {error && (
              <div className="absolute bottom-3 left-3 right-3 bg-bg-surface/95 border border-border-primary rounded px-3 py-2 flex items-center gap-2 text-[11px] text-text-secondary">
                <AlertCircle className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>
        )}

        {/* Three.js Canvas Mount */}
        <div
          ref={containerRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          aria-label={alt}
        />
      </div>

      {/* Bottom Hint */}
      {isModelReady && !compact && (
        <div className="px-3 sm:px-4 py-2 border-t border-border-primary/60 bg-bg-base/70 text-[10px] text-text-muted flex flex-wrap justify-between items-center gap-2">
          <span>Drag to rotate • Scroll or pinch to zoom • Right-drag to pan</span>
          <span className="font-mono">GLB / WebGL</span>
        </div>
      )}
    </div>
  );
};

export default ModelViewer3D;
