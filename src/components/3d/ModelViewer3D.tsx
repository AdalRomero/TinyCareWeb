import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export interface ModelStats {
  width: number;
  length: number;
  height: number;
  vertices: number;
  triangles: number;
}

export type ViewMode = 'solid' | 'wireframe' | 'translucent' | 'original';

export interface ModelViewerProps {
  objUrl: string;
  mtlUrl: string;
  modelName: string;
  currentColor: string;
  viewMode: ViewMode;
  autoRotate: boolean;
  onStatsLoaded?: (stats: ModelStats) => void;
  className?: string;
}

export default function ModelViewer3D({
  objUrl,
  mtlUrl,
  modelName,
  currentColor,
  viewMode,
  autoRotate,
  onStatsLoaded,
  className = '',
}: ModelViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const currentModelRef = useRef<THREE.Group | null>(null);
  const gridRef = useRef<THREE.GridHelper | null>(null);
  const shadowPlaneRef = useRef<THREE.Mesh | null>(null);
  const originalMaterialsRef = useRef<Map<THREE.Mesh, THREE.Material | THREE.Material[]>>(new Map());
  const initialCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(50, 40, 60));
  const maxDimensionRef = useRef<number>(40);

  const [loading, setLoading] = useState<boolean>(true);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isInteracting, setIsInteracting] = useState<boolean>(false);

  const onStatsLoadedRef = useRef(onStatsLoaded);
  useEffect(() => {
    onStatsLoadedRef.current = onStatsLoaded;
  }, [onStatsLoaded]);

  // Initialize Scene, Camera, Lights, Renderer, and OrbitControls
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 450;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = null; // Transparent canvas so background gradients shine through
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(50, 40, 60);
    cameraRef.current = camera;

    // 3. Renderer with antialiasing and shadow support
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true, // Needed for screenshot functionality
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxDistance = 300;
    controls.minDistance = 10;
    controls.autoRotate = false; // Controlled by dedicated useEffect
    controls.autoRotateSpeed = 1.8;
    controls.enablePan = true;
    controlsRef.current = controls;

    const handleStart = () => setIsInteracting(true);
    const handleEnd = () => setIsInteracting(false);
    controls.addEventListener('start', handleStart);
    controls.addEventListener('end', handleEnd);

    // 5. Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const mainKeyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    mainKeyLight.position.set(40, 60, 45);
    mainKeyLight.castShadow = true;
    mainKeyLight.shadow.mapSize.width = 1024;
    mainKeyLight.shadow.mapSize.height = 1024;
    mainKeyLight.shadow.camera.near = 10;
    mainKeyLight.shadow.camera.far = 200;
    mainKeyLight.shadow.bias = -0.0005;
    scene.add(mainKeyLight);

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 1.0); // Soft cool fill
    fillLight.position.set(-45, 30, -35);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xfecdd3, 0.8); // Soft warm rim
    rimLight.position.set(0, -30, -50);
    scene.add(rimLight);

    // 6. Ground Shadow Disc
    const shadowGeo = new THREE.RingGeometry(0, 35, 32);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1;
    scene.add(shadowPlane);
    shadowPlaneRef.current = shadowPlane;

    // 7. Ground Grid Helper (clean, high-tech engineering grid)
    const grid = new THREE.GridHelper(70, 20, 0x14b8a6, 0x334155);
    grid.position.y = -1.02;
    if (grid.material instanceof THREE.Material) {
      grid.material.transparent = true;
      grid.material.opacity = 0.25;
    }
    scene.add(grid);
    gridRef.current = grid;

    // 8. Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // 9. Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container || !renderer || !camera) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      if (newWidth === 0 || newHeight === 0) return;

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleStart);
      controls.removeEventListener('end', handleEnd);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update autoRotate when prop changes
  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  // Load Model with MTLLoader and OBJLoader
  useEffect(() => {
    const scene = sceneRef.current;
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!scene || !camera || !controls) return;

    setLoading(true);
    setLoadProgress(15);
    setLoadError(null);

    // Remove old model if present
    if (currentModelRef.current) {
      scene.remove(currentModelRef.current);
      currentModelRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry?.dispose();
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose());
          } else {
            child.material?.dispose();
          }
        }
      });
      currentModelRef.current = null;
      originalMaterialsRef.current.clear();
    }

    const mtlLoader = new MTLLoader();
    const objLoader = new OBJLoader();

    // Helper to process loaded OBJ and center it
    const processLoadedObject = (object: THREE.Group) => {
      // Filter out Tinkercad dummy marker group_0 (which sits at -999, -999)
      const validMeshes: THREE.Mesh[] = [];
      object.traverse((child) => {
        if (child instanceof THREE.Mesh && !child.name.startsWith('group_0')) {
          // Recompute normals for smooth bevels
          child.geometry.computeVertexNormals();
          child.castShadow = true;
          child.receiveShadow = true;
          validMeshes.push(child);
        }
      });

      if (validMeshes.length === 0) {
        throw new Error('No valid meshes found in OBJ file');
      }

      const modelGroup = new THREE.Group();
      originalMaterialsRef.current.clear();

      validMeshes.forEach((mesh) => {
        // Save original material reference
        originalMaterialsRef.current.set(mesh, mesh.material);
        modelGroup.add(mesh);
      });

      // Compute bounding box of valid meshes
      const box = new THREE.Box3().setFromObject(modelGroup);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());

      // Center model at (0, 0, 0) and place bottom at y = 0
      modelGroup.position.x = -center.x;
      modelGroup.position.z = -center.z;
      modelGroup.position.y = -box.min.y;

      // Group container to allow rotation
      const wrapperGroup = new THREE.Group();
      wrapperGroup.add(modelGroup);
      scene.add(wrapperGroup);
      currentModelRef.current = wrapperGroup;

      // Adjust shadow plane and grid to match model size
      const maxDim = Math.max(size.x, size.y, size.z);
      maxDimensionRef.current = maxDim;

      if (shadowPlaneRef.current) {
        shadowPlaneRef.current.scale.set(maxDim / 20, maxDim / 20, 1);
        shadowPlaneRef.current.position.y = -0.05;
      }
      if (gridRef.current) {
        gridRef.current.position.y = -0.08;
      }

      // Frame camera nicely
      const dist = maxDim * 2.1;
      const initialCam = new THREE.Vector3(dist * 0.9, dist * 0.7, dist * 1.1);
      initialCamPosRef.current.copy(initialCam);
      camera.position.copy(initialCam);
      camera.near = maxDim / 50;
      camera.far = maxDim * 40;
      camera.updateProjectionMatrix();

      controls.target.set(0, size.y / 2, 0);
      controls.minDistance = maxDim * 0.4;
      controls.maxDistance = maxDim * 8.0;
      controls.update();

      // Calculate stats
      let totalVertices = 0;
      let totalTriangles = 0;
      validMeshes.forEach((mesh) => {
        if (mesh.geometry) {
          totalVertices += mesh.geometry.attributes.position.count;
          totalTriangles += mesh.geometry.index
            ? mesh.geometry.index.count / 3
            : mesh.geometry.attributes.position.count / 3;
        }
      });

      if (onStatsLoadedRef.current) {
        onStatsLoadedRef.current({
          width: parseFloat(size.x.toFixed(1)),
          length: parseFloat(size.y.toFixed(1)),
          height: parseFloat(size.z.toFixed(1)),
          vertices: totalVertices,
          triangles: Math.round(totalTriangles),
        });
      }

      setLoadProgress(100);
      setLoading(false);
    };

    // Load MTL first, then OBJ
    mtlLoader.load(
      mtlUrl,
      (materials) => {
        setLoadProgress(45);
        materials.preload();
        objLoader.setMaterials(materials);

        objLoader.load(
          objUrl,
          (object) => {
            setLoadProgress(85);
            processLoadedObject(object);
          },
          (xhr) => {
            if (xhr.total > 0) {
              const p = Math.round((xhr.loaded / xhr.total) * 45) + 45;
              setLoadProgress(p);
            }
          },
          (error) => {
            console.error('Error loading OBJ:', error);
            setLoadError('No se pudo cargar el archivo 3D .obj.');
            setLoading(false);
          }
        );
      },
      undefined,
      (mtlErr) => {
        console.warn('MTL could not be loaded, proceeding with default material:', mtlErr);
        // Fallback: load OBJ without MTL
        objLoader.load(
          objUrl,
          (object) => {
            processLoadedObject(object);
          },
          (xhr) => {
            if (xhr.total > 0) {
              setLoadProgress(Math.round((xhr.loaded / xhr.total) * 90));
            }
          },
          (error) => {
            console.error('Error loading OBJ fallback:', error);
            setLoadError('Error al leer el modelo 3D.');
            setLoading(false);
          }
        );
      }
    );
  }, [objUrl, mtlUrl]);

  // Apply visual mode and color changes dynamically
  useEffect(() => {
    if (!currentModelRef.current) return;

    currentModelRef.current.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        if (viewMode === 'original') {
          // Restore original MTL material
          const orig = originalMaterialsRef.current.get(child);
          if (orig) {
            child.material = orig;
            if (child.material instanceof THREE.Material) {
              child.material.wireframe = false;
            }
          }
        } else if (viewMode === 'wireframe') {
          child.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color(currentColor),
            wireframe: true,
            roughness: 0.4,
            metalness: 0.1,
          });
        } else if (viewMode === 'translucent') {
          // Medical grade semi-transparent silicone view
          child.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(currentColor),
            transparent: true,
            opacity: 0.6,
            roughness: 0.25,
            metalness: 0.05,
            transmission: 0.7,
            thickness: 2.0,
            wireframe: false,
            side: THREE.DoubleSide,
          });
        } else {
          // 'solid' - Realistic medical grade TPU / Silicone finish
          child.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color(currentColor),
            roughness: 0.55,
            metalness: 0.08,
            wireframe: false,
          });
        }
      }
    });
  }, [viewMode, currentColor, loading]);

  // Camera presets
  const setCameraView = useCallback((preset: 'iso' | 'top' | 'front' | 'side' | 'reset') => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;

    const maxDim = maxDimensionRef.current;
    const dist = maxDim * 2.2;

    switch (preset) {
      case 'iso':
        camera.position.set(dist * 0.9, dist * 0.7, dist * 1.1);
        break;
      case 'top':
        camera.position.set(0.001, dist * 1.6, 0);
        break;
      case 'front':
        camera.position.set(0, dist * 0.4, dist * 1.5);
        break;
      case 'side':
        camera.position.set(dist * 1.5, dist * 0.4, 0);
        break;
      case 'reset':
        camera.position.copy(initialCamPosRef.current);
        break;
    }
    controls.update();
  }, []);

  // Screenshot capture
  const handleTakeScreenshot = useCallback(() => {
    const renderer = rendererRef.current;
    const scene = sceneRef.current;
    const camera = cameraRef.current;
    if (!renderer || !scene || !camera) return;

    renderer.render(scene, camera);
    const dataUrl = renderer.domElement.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `TinyCare-${modelName.replace(/\s+/g, '_')}-3D.png`;
    link.href = dataUrl;
    link.click();
  }, [modelName]);

  // Toggle Fullscreen
  const toggleFullscreen = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full min-h-[420px] select-none rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800/80 shadow-2xl ${className}`}
    >
      {/* ── Top Bar Controls ────────────────────────────────────────── */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
        {/* Model Badge */}
        <div className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-md border border-slate-700/60 shadow-lg text-xs font-medium text-slate-200">
          <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
          <span className="font-heading font-bold text-white">{modelName}</span>
          <span className="text-slate-400 font-mono text-[11px]">.OBJ 3D</span>
        </div>

        {/* View Angle Presets & Screenshot */}
        <div className="pointer-events-auto flex items-center gap-1.5 bg-slate-900/85 backdrop-blur-md border border-slate-700/60 rounded-2xl p-1 shadow-lg">
          <button
            onClick={() => setCameraView('iso')}
            title="Vista Isométrica"
            className="px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
          >
            Iso
          </button>
          <button
            onClick={() => setCameraView('top')}
            title="Vista Superior"
            className="px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
          >
            Sup
          </button>
          <button
            onClick={() => setCameraView('front')}
            title="Vista Frontal"
            className="px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
          >
            Front
          </button>
          <button
            onClick={() => setCameraView('side')}
            title="Vista Lateral"
            className="px-2.5 py-1 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
          >
            Lat
          </button>

          <div className="w-px h-4 bg-slate-700 mx-0.5" />

          {/* Screenshot */}
          <button
            onClick={handleTakeScreenshot}
            title="Tomar captura en PNG"
            className="p-1.5 text-slate-300 hover:text-accent hover:bg-slate-800 rounded-lg transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all"
          >
            {isFullscreen ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ── Hint Overlay: Arrastra para rotar ───────────────────────── */}
      <div
        className={`absolute bottom-4 left-4 z-20 pointer-events-none transition-opacity duration-500 ${
          isInteracting ? 'opacity-20' : 'opacity-85'
        }`}
      >
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-800 text-[11px] text-slate-300">
          <svg className="w-3.5 h-3.5 text-accent animate-spin" style={{ animationDuration: '6s' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span>Arrastra 360° • Rueda para zoom • Clic derecho para desplazar</span>
        </div>
      </div>

      {/* ── Reset Camera Floating Button ────────────────────────────── */}
      <div className="absolute bottom-4 right-4 z-20">
        <button
          onClick={() => setCameraView('reset')}
          title="Centrar y reajustar cámara"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/85 hover:bg-slate-800 backdrop-blur-md border border-slate-700/60 text-xs font-medium text-slate-200 hover:text-white transition-all shadow-lg active:scale-95"
        >
          <svg className="w-3.5 h-3.5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
          <span>Centrar</span>
        </button>
      </div>

      {/* ── Loading Overlay ─────────────────────────────────────────── */}
      {loading && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/85 backdrop-blur-md transition-opacity duration-300">
          <div className="relative w-16 h-16 mb-4">
            <div className="absolute inset-0 rounded-2xl border-2 border-slate-800" />
            <div
              className="absolute inset-0 rounded-2xl border-2 border-t-accent border-r-primary border-b-transparent border-l-transparent animate-spin"
              style={{ animationDuration: '1.2s' }}
            />
            <div className="absolute inset-2 rounded-xl bg-slate-900 flex items-center justify-center text-xs font-mono font-bold text-accent">
              3D
            </div>
          </div>
          <p className="text-sm font-heading font-bold text-white mb-2">
            Cargando modelo {modelName}...
          </p>
          <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-300 rounded-full"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <span className="text-[11px] font-mono text-slate-400 mt-2">{loadProgress}%</span>
        </div>
      )}

      {/* ── Error Overlay ───────────────────────────────────────────── */}
      {loadError && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center p-6 text-center bg-slate-950/90 backdrop-blur-md">
          <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mb-3">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h4 className="text-white font-heading font-bold text-base mb-1">Error al procesar modelo</h4>
          <p className="text-slate-400 text-xs max-w-sm mb-4">{loadError}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700"
          >
            Reintentar
          </button>
        </div>
      )}
    </div>
  );
}
