let scene, camera, renderer, heartMesh, particles;
let orbit = { theta: -0.5, phi: 0.2, radius: 4.3, isDragging: false, prevX: 0, prevY: 0 };
let isSurpriseStarted = false;

function initThree() {
  const container = document.getElementById("three-container");
  if (!container) return;

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x12051f, 0.12);

  const width = container.clientWidth;
  const height = container.clientHeight;

  camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(0, 0.6, 4.3);

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  if (renderer.outputColorSpace !== undefined) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  } else if (renderer.outputEncoding !== undefined) {
    renderer.outputEncoding = THREE.sRGBEncoding;
  }

  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0xffc9ff, 0.7);
  scene.add(ambientLight);

  const pinkLight = new THREE.PointLight(0xff66c4, 1.3, 12);
  pinkLight.position.set(3, 2.5, 3);
  scene.add(pinkLight);

  const purpleLight = new THREE.PointLight(0xa46bff, 1.1, 10);
  purpleLight.position.set(-3, -2, -2.5);
  scene.add(purpleLight);

  const heartGeometry = createHeartGeometry();
  const heartMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xff66c4,
    emissive: 0xff1e8f,
    emissiveIntensity: 0.4,
    metalness: 0.3,
    roughness: 0.15,
    transmission: 0.25,
    thickness: 0.8,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  });

  heartMesh = new THREE.Mesh(heartGeometry, heartMaterial);
  heartMesh.position.set(0, 0.1, 0);
  heartMesh.rotation.set(0.1, -0.5, 0.1);
  scene.add(heartMesh);

  const auraGeometry = new THREE.SphereGeometry(2.6, 32, 32);
  const auraMaterial = new THREE.MeshBasicMaterial({
    color: 0xffb6e6,
    transparent: true,
    opacity: 0.08,
    side: THREE.BackSide,
  });
  const aura = new THREE.Mesh(auraGeometry, auraMaterial);
  scene.add(aura);

  const particleCount = 220;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const color = new THREE.Color();

  const palette = [0xffb6e6, 0xff66c4, 0xfff0ff, 0xa06bff];

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    const radius = THREE.MathUtils.randFloat(1.6, 3.4);
    const angle = THREE.MathUtils.randFloat(0, Math.PI * 2);
    const y = THREE.MathUtils.randFloat(-1.1, 1.6);

    positions[i3] = Math.cos(angle) * radius;
    positions[i3 + 1] = y;
    positions[i3 + 2] = Math.sin(angle) * radius;

    color.setHex(palette[Math.floor(Math.random() * palette.length)]);
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );
  particleGeometry.setAttribute(
    "color",
    new THREE.BufferAttribute(colors, 3)
  );

  const particleMaterial = new THREE.PointsMaterial({
    size: 0.06,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);

  updateOrbitCamera();
  const el = renderer.domElement;
  el.addEventListener("mousedown", onOrbitPointerDown);
  el.addEventListener("mousemove", onOrbitPointerMove);
  el.addEventListener("mouseup", onOrbitPointerUp);
  el.addEventListener("mouseleave", onOrbitPointerUp);

  window.addEventListener("resize", onWindowResize);
  animate();
}

function updateOrbitCamera() {
  const t = orbit.theta;
  const p = orbit.phi;
  const r = orbit.radius;
  const y = 0.1;
  camera.position.x = r * Math.cos(p) * Math.sin(t);
  camera.position.y = y + r * Math.sin(p);
  camera.position.z = r * Math.cos(p) * Math.cos(t);
  camera.lookAt(0, y, 0);
}

function onOrbitPointerDown(e) {
  orbit.isDragging = true;
  orbit.prevX = e.clientX;
  orbit.prevY = e.clientY;
}

function onOrbitPointerMove(e) {
  if (!orbit.isDragging) return;
  orbit.theta -= (e.clientX - orbit.prevX) * 0.005;
  orbit.phi += (e.clientY - orbit.prevY) * 0.005;
  orbit.phi = Math.max(-0.8, Math.min(0.8, orbit.phi));
  orbit.prevX = e.clientX;
  orbit.prevY = e.clientY;
  updateOrbitCamera();
}

function onOrbitPointerUp() {
  orbit.isDragging = false;
}

function createHeartGeometry() {
  const x = 0,
    y = 0;
  const heartShape = new THREE.Shape();

  heartShape.moveTo(x + 0, y + 0.6);
  heartShape.bezierCurveTo(x + 0, y + 0.9, x - 0.35, y + 1.1, x - 0.7, y + 1.1);
  heartShape.bezierCurveTo(x - 1.3, y + 1.1, x - 1.4, y + 0.3, x - 1.4, y + 0.3);
  heartShape.bezierCurveTo(x - 1.4, y - 0.4, x - 0.7, y - 0.95, x + 0, y - 1.4);
  heartShape.bezierCurveTo(x + 0.7, y - 0.95, x + 1.4, y - 0.4, x + 1.4, y + 0.3);
  heartShape.bezierCurveTo(x + 1.4, y + 0.3, x + 1.3, y + 1.1, x + 0.7, y + 1.1);
  heartShape.bezierCurveTo(x + 0.35, y + 1.1, x + 0, y + 0.9, x + 0, y + 0.6);

  const extrudeSettings = {
    depth: 0.5,
    bevelEnabled: true,
    bevelThickness: 0.2,
    bevelSize: 0.15,
    bevelSegments: 24,
    steps: 4,
  };

  const geometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
  geometry.center();
  return geometry;
}

function onWindowResize() {
  const container = document.getElementById("three-container");
  if (!container || !camera || !renderer) return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
}

function animate() {
  requestAnimationFrame(animate);

  if (heartMesh) {
    const time = performance.now() * 0.001;
    heartMesh.rotation.y += 0.0035;
    heartMesh.rotation.z = Math.sin(time * 0.5) * 0.2;
    heartMesh.position.y = Math.sin(time * 1.1) * 0.12;
  }

  if (particles) {
    const positions = particles.geometry.attributes.position.array;
    const time = performance.now() * 0.0006;

    for (let i = 0; i < positions.length; i += 3) {
      const y = positions[i + 1];
      positions[i + 1] = y + Math.sin(time + i * 0.01) * 0.004;
    }
    particles.geometry.attributes.position.needsUpdate = true;
  }

  if (!orbit.isDragging) {
    orbit.theta += 0.0008;
    updateOrbitCamera();
  }

  if (renderer && scene && camera) {
    renderer.render(scene, camera);
  }
}

function triggerConfettiBurst() {
  const layer = document.getElementById("confetti-layer");
  if (!layer) return;

  const colors = [
    "rgba(255, 119, 200, 1)",
    "rgba(255, 182, 230, 1)",
    "rgba(160, 107, 255, 1)",
    "rgba(255, 240, 255, 1)",
  ];

  const pieces = 120;
  for (let i = 0; i < pieces; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];
    piece.style.animation = `confetti-fall ${
      2.9 + Math.random() * 1.5
    }s ease-out forwards`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;

    layer.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 4800);
  }
}

function setupMusicControls() {
  const audio = document.getElementById("bg-music");
  const muteToggle = document.getElementById("mute-toggle");
  const startButton = document.getElementById("start-surprise");

  if (!audio || !muteToggle || !startButton) return;

  let isPlaying = false;

  async function playMusic() {
    try {
      await audio.play();
      isPlaying = true;
      muteToggle.textContent = "Pause song";
      muteToggle.setAttribute("aria-pressed", "true");
    } catch (err) {
      // Autoplay blocked; user can try again with the button
      console.warn("Autoplay blocked, wait for user interaction", err);
    }
  }

  function pauseMusic() {
    audio.pause();
    isPlaying = false;
    muteToggle.textContent = "Play song";
    muteToggle.setAttribute("aria-pressed", "false");
  }

  startButton.addEventListener("click", () => {
    if (!isSurpriseStarted) {
      isSurpriseStarted = true;
      triggerConfettiBurst();
      playMusic();
      pulseHeart();
    } else {
      triggerConfettiBurst();
      pulseHeart();
    }
  });

  muteToggle.addEventListener("click", () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  });

  const wishButton = document.getElementById("wish-button");
  if (wishButton) {
    wishButton.addEventListener("click", () => {
      triggerConfettiBurst();
      pulseHeart(true);
      playBlowOutSequence();
    });
  }
}

function playBlowOutSequence() {
  const overlay = document.getElementById("candle-overlay");
  if (!overlay) return;

  overlay.classList.add("show");

  // Give her a moment before the candles blow out.
  setTimeout(() => {
    overlay.classList.add("blow");
  }, 2300);

  // Keep the moment a bit longer, then fade away.
  setTimeout(() => {
    overlay.classList.remove("blow");
    overlay.classList.remove("show");
  }, 6200);
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("reveal-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  elements.forEach((el) => observer.observe(el));
}

function pulseHeart(big = false) {
  if (!heartMesh) return;

  const originalScale = heartMesh.scale.clone();
  const targetScale = big
    ? originalScale.clone().multiplyScalar(1.2)
    : originalScale.clone().multiplyScalar(1.08);

  const duration = 220;
  const start = performance.now();

  function animatePulse(now) {
    const elapsed = now - start;
    const t = Math.min(elapsed / duration, 1);
    const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    heartMesh.scale.lerpVectors(originalScale, targetScale, ease);

    if (t < 1) {
      requestAnimationFrame(animatePulse);
    } else {
      const backStart = performance.now();
      function animateBack(backNow) {
        const backElapsed = backNow - backStart;
        const bt = Math.min(backElapsed / duration, 1);
        const backEase = 1 - Math.pow(1 - bt, 3);

        heartMesh.scale.lerpVectors(targetScale, originalScale, backEase);
        if (bt < 1) {
          requestAnimationFrame(animateBack);
        }
      }
      requestAnimationFrame(animateBack);
    }
  }

  requestAnimationFrame(animatePulse);
}

document.addEventListener("DOMContentLoaded", () => {
  initThree();
  setupMusicControls();
  setupRevealAnimations();
});

