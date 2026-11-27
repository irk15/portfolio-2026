import type * as THREE from 'three';

export interface HeroController {
  destroy: () => void;
}

export async function mountHeroStage(root: HTMLElement): Promise<HeroController> {
  const canvas = root.querySelector<HTMLCanvasElement>('[data-hero-canvas]');
  const viewport = root.querySelector<HTMLElement>('.stage-viewport') || root;
  const fallback = root.querySelector<HTMLElement>('[data-hero-fallback]');
  const sliderHandle = root.querySelector<HTMLElement>('[data-slider-handle]');
  const dividerLine = root.querySelector<HTMLElement>('[data-slider-line]');
  const readout = root.querySelector<HTMLElement>('[data-hero-telemetry]');
  const presetBtns = root.querySelectorAll<HTMLButtonElement>('[data-split-preset]');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let split = 0.54;
  let targetSplit = 0.54;
  let pointerX = 0;
  let pointerY = 0;
  let targetPointerX = 0;
  let targetPointerY = 0;
  let scrollProgress = 0;
  let dragging = false;
  let rafId = 0;
  let destroyed = false;
  let cleanupWebGL: (() => void) | null = null;

  function applySplitUI(val: number) {
    const clamped = Math.max(0.04, Math.min(0.96, val));
    const pct = Math.round(clamped * 100);
    root.style.setProperty('--split', `${(clamped * 100).toFixed(2)}%`);
    if (dividerLine) dividerLine.style.left = `${(clamped * 100).toFixed(2)}%`;
    if (sliderHandle) {
      sliderHandle.style.left = `${(clamped * 100).toFixed(2)}%`;
      sliderHandle.setAttribute('aria-valuenow', String(pct));
    }
    if (readout) {
      const codePct = 100 - pct;
      readout.textContent = `DESIGN ${String(pct).padStart(2, '0')}% // CODE ${String(codePct).padStart(2, '0')}% · XY ${pointerX.toFixed(2)}, ${pointerY.toFixed(2)}`;
    }
    presetBtns.forEach((btn) => {
      const p = Number(btn.dataset.splitPreset);
      const isNear = Math.abs(p - clamped) < 0.06;
      btn.setAttribute('aria-pressed', String(isNear));
    });
  }

  function updateSplitFromClientX(clientX: number) {
    const rect = viewport.getBoundingClientRect();
    if (rect.width <= 0) return;
    targetSplit = Math.max(0.04, Math.min(0.96, (clientX - rect.left) / rect.width));
    if (prefersReducedMotion || !cleanupWebGL) {
      split = targetSplit;
      applySplitUI(split);
    }
  }

  const onPointerDown = (e: PointerEvent) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('[data-split-preset]') || target?.closest('.stage-bar-top')) return;
    dragging = true;
    sliderHandle?.setPointerCapture?.(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const onPointerMove = (e: PointerEvent) => {
    const rect = viewport.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      targetPointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetPointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    }
    if (dragging) {
      updateSplitFromClientX(e.clientX);
    }
  };

  const onPointerUp = () => {
    dragging = false;
  };

  const onKeyDown = (e: KeyboardEvent) => {
    let next: number | null = null;
    if (e.key === 'ArrowLeft') next = targetSplit - 0.04;
    else if (e.key === 'ArrowRight') next = targetSplit + 0.04;
    else if (e.key === 'Home') next = 0.06;
    else if (e.key === 'End') next = 0.94;
    if (next !== null) {
      e.preventDefault();
      targetSplit = Math.max(0.04, Math.min(0.96, next));
      split = targetSplit;
      applySplitUI(split);
    }
  };

  const onScroll = () => {
    const maxH = Math.max(1, window.innerHeight);
    scrollProgress = Math.min(1.5, window.scrollY / maxH);
  };

  root.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  sliderHandle?.addEventListener('keydown', onKeyDown);
  window.addEventListener('scroll', onScroll, { passive: true });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = Number(btn.dataset.splitPreset);
      if (!Number.isNaN(v)) {
        targetSplit = v;
        if (prefersReducedMotion || !cleanupWebGL) {
          split = targetSplit;
          applySplitUI(split);
        }
      }
    });
  });

  applySplitUI(split);

  // Lazy-load Three.js after initial paint or first user interaction (never block initial load with WebGL context init)
  const canTryWebGL = !prefersReducedMotion && Boolean(canvas) && 'WebGLRenderingContext' in window;

  let webglStarted = false;
  let io: IntersectionObserver | null = null;
  let isVisible = true;
  let bootTimer = 0;

  async function bootWebGL() {
    if (webglStarted || destroyed || !canTryWebGL || !canvas) return;
    webglStarted = true;
    try {
      const THREE = await import('three');
      if (destroyed) return;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setScissorTest(true);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
      camera.position.set(0, 0.15, 6.2);

      // Shared organic faceted monolith geometry
      const baseGeo = new THREE.IcosahedronGeometry(1.42, 2);
      const posAttr = baseGeo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < posAttr.count; i++) {
        v.fromBufferAttribute(posAttr, i);
        const wave =
          Math.sin(v.x * 2.4 + 0.5) * 0.14 +
          Math.cos(v.y * 2.8 - 0.3) * 0.14 +
          Math.sin(v.z * 2.2) * 0.1;
        v.multiplyScalar(1 + wave);
        posAttr.setXYZ(i, v.x, v.y, v.z);
      }
      baseGeo.computeVertexNormals();

      const ringGeo = new THREE.TorusGeometry(2.12, 0.022, 16, 96);
      const innerRingGeo = new THREE.TorusGeometry(1.85, 0.012, 12, 72);

      // Scene A: DESIGN (Studio lit sculptural material)
      const designScene = new THREE.Scene();
      const hemi = new THREE.HemisphereLight(0xf3efe7, 0x26262e, 1.35);
      const keyLight = new THREE.DirectionalLight(0xfff9ee, 3.1);
      keyLight.position.set(3.2, 4.2, 5.2);
      const fillLight = new THREE.DirectionalLight(0xd9d4c9, 1.35);
      fillLight.position.set(-3.5, 1.5, 3.5);
      const rimLime = new THREE.DirectionalLight(0xd9ff3f, 2.4);
      rimLime.position.set(-4.0, -2.5, 1.8);
      designScene.add(hemi, keyLight, fillLight, rimLime);

      const designGroup = new THREE.Group();
      const monolithMat = new THREE.MeshPhysicalMaterial({
        color: 0x3b3a44,
        metalness: 0.42,
        roughness: 0.28,
        clearcoat: 0.9,
        clearcoatRoughness: 0.16,
        flatShading: true,
      });
      const designMesh = new THREE.Mesh(baseGeo, monolithMat);

      const designRingMat = new THREE.MeshStandardMaterial({
        color: 0xf3efe7,
        metalness: 0.85,
        roughness: 0.22,
      });
      const designRing = new THREE.Mesh(ringGeo, designRingMat);
      designRing.rotation.set(Math.PI * 0.34, 0.3, 0.2);

      const accentRingMat = new THREE.MeshStandardMaterial({
        color: 0xd9ff3f,
        emissive: 0xd9ff3f,
        emissiveIntensity: 0.45,
        metalness: 0.3,
        roughness: 0.35,
      });
      const designInnerRing = new THREE.Mesh(innerRingGeo, accentRingMat);
      designInnerRing.rotation.set(-Math.PI * 0.28, -0.4, 0.5);

      designGroup.add(designMesh, designRing, designInnerRing);
      designScene.add(designGroup);

      // Scene B: CODE (Wireframe + vertex points + blueprint ring)
      const codeScene = new THREE.Scene();
      const codeGroup = new THREE.Group();

      const wireGeo = new THREE.WireframeGeometry(baseGeo);
      const wireMat = new THREE.LineBasicMaterial({
        color: 0xd9ff3f,
        transparent: true,
        opacity: 0.78,
      });
      const codeWire = new THREE.LineSegments(wireGeo, wireMat);

      const pointsMat = new THREE.PointsMaterial({
        color: 0xf3efe7,
        size: 0.045,
        sizeAttenuation: true,
      });
      const codePoints = new THREE.Points(baseGeo, pointsMat);

      const ringWire = new THREE.LineSegments(
        new THREE.WireframeGeometry(ringGeo),
        new THREE.LineBasicMaterial({ color: 0xf3efe7, transparent: true, opacity: 0.42 })
      );
      ringWire.rotation.copy(designRing.rotation);

      const innerRingWire = new THREE.LineSegments(
        new THREE.WireframeGeometry(innerRingGeo),
        new THREE.LineBasicMaterial({ color: 0xd9ff3f, transparent: true, opacity: 0.55 })
      );
      innerRingWire.rotation.copy(designInnerRing.rotation);

      const gridHelper = new THREE.GridHelper(10, 18, 0xd9ff3f, 0x26262c);
      gridHelper.position.y = -2.1;
      (gridHelper.material as THREE.Material).transparent = true;
      (gridHelper.material as THREE.Material).opacity = 0.28;

      codeGroup.add(codeWire, codePoints, ringWire, innerRingWire);
      codeScene.add(codeGroup, gridHelper);

      const resize = () => {
        const w = viewport.clientWidth;
        const h = viewport.clientHeight;
        if (w <= 0 || h <= 0) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };

      const ro = new ResizeObserver(resize);
      ro.observe(viewport);
      resize();

      if (fallback) fallback.hidden = true;
      canvas.style.opacity = '1';

      const startTime = performance.now();

      const renderFrame = () => {
        if (destroyed) return;
        if (!isVisible) {
          rafId = 0;
          return;
        }
        const t = (performance.now() - startTime) * 0.001;

        split += (targetSplit - split) * 0.14;
        pointerX += (targetPointerX - pointerX) * 0.08;
        pointerY += (targetPointerY - pointerY) * 0.08;

        const rotY = t * 0.22 + pointerX * 0.55 + scrollProgress * 1.1;
        const rotX = Math.sin(t * 0.35) * 0.14 - pointerY * 0.35 + scrollProgress * 0.35;
        const scale = Math.max(0.75, 1 - scrollProgress * 0.16);

        designGroup.rotation.set(rotX, rotY, 0);
        designGroup.scale.setScalar(scale);
        codeGroup.rotation.copy(designGroup.rotation);
        codeGroup.scale.copy(designGroup.scale);

        designRing.rotation.z = t * 0.16;
        ringWire.rotation.z = t * 0.16;
        designInnerRing.rotation.x = -Math.PI * 0.28 + t * 0.12;
        innerRingWire.rotation.x = designInnerRing.rotation.x;

        const w = viewport.clientWidth;
        const h = viewport.clientHeight;
        if (w > 0 && h > 0) {
          const splitPx = Math.round(w * split);

          // Left: DESIGN layer
          renderer.setViewport(0, 0, w, h);
          renderer.setScissor(0, 0, splitPx, h);
          renderer.render(designScene, camera);

          // Right: CODE layer
          renderer.setScissor(splitPx, 0, w - splitPx, h);
          renderer.render(codeScene, camera);
        }

        applySplitUI(split);
        rafId = requestAnimationFrame(renderFrame);
      };

      io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (isVisible && !rafId && !destroyed) {
            rafId = requestAnimationFrame(renderFrame);
          }
        },
        { threshold: 0.05 }
      );
      io.observe(root);

      rafId = requestAnimationFrame(renderFrame);

      cleanupWebGL = () => {
        cancelAnimationFrame(rafId);
        io?.disconnect();
        ro.disconnect();
        baseGeo.dispose();
        ringGeo.dispose();
        innerRingGeo.dispose();
        wireGeo.dispose();
        monolithMat.dispose();
        designRingMat.dispose();
        accentRingMat.dispose();
        wireMat.dispose();
        pointsMat.dispose();
        renderer.dispose();
      };
    } catch {
      if (fallback) fallback.hidden = false;
    }
  }

  if (canTryWebGL) {
    const triggerBoot = () => {
      window.clearTimeout(bootTimer);
      void bootWebGL();
    };
    window.addEventListener('pointermove', triggerBoot, { once: true, passive: true });
    window.addEventListener('wheel', triggerBoot, { once: true, passive: true });
    window.addEventListener('touchstart', triggerBoot, { once: true, passive: true });
    root.addEventListener('pointerdown', triggerBoot, { once: true, passive: true });
    bootTimer = window.setTimeout(triggerBoot, 15000);
  } else if (fallback) {
    fallback.hidden = false;
  }

  return {
    destroy: () => {
      destroyed = true;
      window.clearTimeout(bootTimer);
      cleanupWebGL?.();
      root.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      sliderHandle?.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    },
  };
}
