/**
 * Seth Coulter — 3D Photography Portfolio
 * script.js — Three.js hero + interactive in-page galleries + 3D photo viewer + premium parallax
 * Uses modern import maps (three@0.184.0)
 */

const GALLERY_DATA = {
    automotive: {
        key: 'automotive',
        title: 'Automotive',
        label: 'CANEPA AUTOMOTIVE',
        desc: 'Studio documentation of rare prototypes, historic vehicles, and museum-class automobiles. Precision lighting and meticulous detail work for Canepa in Scotts Valley, California. Featured: 1992 Porsche 964 Carrera RS NGT Macau Edition.',
        images: [
            { id: 1, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--18_53475105529_o.jpg', caption: 'Porsche 964 Carrera RS NGT Macau Edition — profile' },
            { id: 2, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--28_53475210155_o.jpg', caption: 'Porsche 964 — three-quarter hero angle' },
            { id: 3, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--23_53475105664_o.jpg', caption: 'Porsche 964 RS NGT — dramatic front three-quarter' },
            { id: 4, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--19_53474791211_o.jpg', caption: 'Porsche 964 — rear three-quarter light' },
            { id: 5, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--21_53474931178_o.jpg', caption: 'Porsche 964 Macau Edition — side study' },
            { id: 6, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--37_53475210100_o.jpg', caption: 'Porsche 964 — low angle detail' },
            { id: 7, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--41_53475105574_o.jpg', caption: 'Porsche 964 RS NGT — headlight & fender' },
            { id: 8, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--12_53474931243_o.jpg', caption: 'Porsche 964 — classic studio portrait' },
            { id: 9, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--22_53475210190_o.jpg', caption: 'Porsche 964 — motion & form' },
            { id: 10, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--33_53474930923_o.jpg', caption: 'Porsche 964 NGT — wheel & arch detail' },
            { id: 11, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--40_53474931043_o.jpg', caption: 'Porsche 964 — interior & cockpit' },
            { id: 12, url: 'images/automotive/92-porsche-964-carrera-rs-ngt-macau-ediion--38_53474791121_o.jpg', caption: 'Porsche 964 Macau Edition — final hero' },
            { id: 13, url: 'images/automotive/automotive.jpg', caption: 'Archive — Classic automotive study' }
        ]
    },
    personal: {
        key: 'personal',
        title: 'Personal',
        label: 'INTIMATE WORK',
        desc: 'Quiet moments, personal explorations, and visual poems. Work made for myself and close collaborators — where the camera becomes a diary.',
        images: [
            { id: 1, url: 'images/personal/personal.jpg', caption: 'Overland Park, quiet morning' },
            { id: 2, url: 'https://picsum.photos/id/1005/1600/1200', caption: 'Portrait in late light' },
            { id: 3, url: 'https://picsum.photos/id/1011/1600/1200', caption: 'Hands, film grain study' },
            { id: 4, url: 'https://picsum.photos/id/1009/1600/1200', caption: 'Pacific Northwest coast' },
            { id: 5, url: 'https://picsum.photos/id/133/1600/1200', caption: 'Interior, window light' },
            { id: 6, url: 'https://picsum.photos/id/180/1600/1200', caption: 'Road trip, American West' },
            { id: 7, url: 'https://picsum.photos/id/201/1600/1200', caption: 'Golden hour self-portrait study' }
        ]
    },
    military: {
        key: 'military',
        title: 'Military & Documentary',
        label: 'DEFENSE POW/MIA & BLM',
        desc: 'Forensic documentation and public affairs photography for the Defense POW/MIA Accounting Agency and Bureau of Land Management. Sensitive sites, evidentiary work, and environmental storytelling.',
        images: [
            { id: 1, url: 'images/military/military.jpg', caption: 'Excavation site documentation' },
            { id: 2, url: 'https://picsum.photos/id/1033/1600/1200', caption: 'Field work, Pacific theater' },
            { id: 3, url: 'https://picsum.photos/id/1040/1600/1200', caption: 'Memorial detail' },
            { id: 4, url: 'https://picsum.photos/id/133/1600/1200', caption: 'Evidence collection' },
            { id: 5, url: 'https://picsum.photos/id/201/1600/1200', caption: 'Remote terrain study' },
            { id: 6, url: 'https://picsum.photos/id/29/1600/1200', caption: 'Public affairs portrait' },
            { id: 7, url: 'https://picsum.photos/id/160/1600/1200', caption: 'Field documentation — Pacific' }
        ]
    },
    graphic: {
        key: 'graphic',
        title: 'Graphic & Conceptual',
        label: 'AI + DESIGN EXPLORATIONS',
        desc: 'Generative concept development, graphic systems, and visual storytelling experiments. Bridging traditional photography with emerging AI tools while keeping the human eye at the center.',
        images: [
            { id: 1, url: 'images/graphic/graphics.jpg', caption: 'Rebranding concepts for BLM' },
            { id: 2, url: 'https://picsum.photos/id/160/1600/1200', caption: 'Poster series, typography study' },
            { id: 3, url: 'https://picsum.photos/id/251/1600/1200', caption: 'Generative landscape tests' },
            { id: 4, url: 'https://picsum.photos/id/201/1600/1200', caption: 'Book cover explorations' },
            { id: 5, url: 'https://picsum.photos/id/30/1600/1200', caption: 'Campaign identity system' },
            { id: 6, url: 'https://picsum.photos/id/29/1600/1200', caption: 'Experimental type & image' }
        ]
    }
};

// Current state
let currentGalleryKey = null;
let currentGalleryImages = [];
let currentImageIndex = 0;

// Three.js references for 3D viewer
let viewerRenderer = null;
let viewerScene = null;
let viewerCamera = null;
let viewerControls = null;
let viewerPlane = null;
let viewerAnimationFrame = null;
let viewerIsUserInteracting = false;

// Hero Three.js
let heroRenderer, heroScene, heroCamera, heroGroup, heroFrame;

// ===================== HERO THREE.JS SCENE =====================
async function initHeroThree() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    try {
        const THREE = await import('three');
        const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');

        heroScene = new THREE.Scene();

        const aspect = window.innerWidth / window.innerHeight;
        heroCamera = new THREE.PerspectiveCamera(52, aspect, 0.1, 100);
        heroCamera.position.set(0, 0.5, 5.5);

        heroRenderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
            powerPreference: "high-performance"
        });
        heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        heroRenderer.setSize(window.innerWidth, window.innerHeight);

        // Studio lighting
        const ambient = new THREE.AmbientLight(0x404040, 0.6);
        heroScene.add(ambient);

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
        keyLight.position.set(5, 8, 6);
        heroScene.add(keyLight);

        const rim = new THREE.DirectionalLight(0x00e5ff, 0.35);
        rim.position.set(-8, -3, -6);
        heroScene.add(rim);

        // Central "lens" element
        const lensGeo = new THREE.SphereGeometry(0.55, 48, 48);
        const lensMat = new THREE.MeshPhongMaterial({
            color: 0x111111,
            shininess: 92,
            specular: 0x222222,
            polygonOffset: true
        });
        const lens = new THREE.Mesh(lensGeo, lensMat);
        heroScene.add(lens);

        // Subtle chrome ring around lens
        const ringGeo = new THREE.TorusGeometry(0.72, 0.035, 18, 64);
        const ringMat = new THREE.MeshPhongMaterial({ color: 0xaaaaaa, shininess: 80 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI * 0.5;
        heroScene.add(ring);

        // Floating photographic "prints" — abstract planes
        heroGroup = new THREE.Group();
        const planeMat = new THREE.MeshPhongMaterial({
            color: 0x1f1f1f,
            shininess: 12,
            specular: 0x111111,
            flatShading: false
        });

        const positions = [
            [-2.8, 1.1, -1.5], [2.6, -0.6, -2.2], [-1.9, -1.4, 1.8],
            [3.1, 1.6, -0.8], [-3.4, -0.3, -1.1], [0.8, 2.3, -3.1]
        ];
        const rotations = [
            [0.4, -0.7, 0.2], [-0.3, 0.9, -0.1], [0.6, 0.3, 0.5],
            [-0.2, -0.8, 0.35], [0.1, 1.1, -0.4], [-0.55, -0.25, 0.7]
        ];

        positions.forEach((pos, i) => {
            const w = 1.65 + (i % 2) * 0.35;
            const h = 1.1 + (i % 3) * 0.2;
            const geo = new THREE.PlaneGeometry(w, h);
            const plane = new THREE.Mesh(geo, planeMat.clone());
            plane.position.set(...pos);
            plane.rotation.set(...rotations[i]);
            plane.userData = { 
                rotSpeed: 0.0006 + Math.random() * 0.0008,
                rotAxis: (i % 2 === 0) ? 'y' : 'x',
                baseRot: rotations[i].slice()
            };
            heroGroup.add(plane);
        });

        heroScene.add(heroGroup);

        // Gentle mouse parallax
        let mouseX = 0, mouseY = 0;
        const onMouseMove = (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 1.6;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 1.1;
        };
        window.addEventListener('mousemove', onMouseMove, { passive: true });

        // Animation loop
        let time = 0;
        const animate = () => {
            heroFrame = requestAnimationFrame(animate);
            time += 0.0035;

            // Slow group drift + individual plane breathing
            heroGroup.rotation.y = Math.sin(time * 0.2) * 0.22 + mouseX * 0.22;
            heroGroup.rotation.x = Math.cos(time * 0.17) * 0.09 + mouseY * 0.15;

            heroGroup.children.forEach((child, idx) => {
                const ud = child.userData;
                if (!ud) return;
                if (ud.rotAxis === 'y') {
                    child.rotation.y = ud.baseRot[1] + Math.sin(time * 1.8 + idx) * 0.08;
                } else {
                    child.rotation.x = ud.baseRot[0] + Math.cos(time * 1.6 + idx) * 0.07;
                }
            });

            // Very subtle lens pulse
            lens.scale.setScalar(1 + Math.sin(time * 3) * 0.015);

            heroRenderer.render(heroScene, heroCamera);
        };
        animate();

        // Resize
        const onResize = () => {
            const w = window.innerWidth;
            const h = window.innerHeight;
            heroCamera.aspect = w / h;
            heroCamera.updateProjectionMatrix();
            heroRenderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);

        // Pause when hero not visible (perf)
        const heroEl = document.getElementById('hero');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting && heroFrame) {
                    cancelAnimationFrame(heroFrame);
                    heroFrame = null;
                } else if (entry.isIntersecting && !heroFrame) {
                    heroFrame = requestAnimationFrame(animate);
                }
            });
        }, { threshold: 0.1 });
        observer.observe(heroEl);

    } catch (err) {
        console.warn('Hero Three.js failed to load. Falling back to static hero.', err);
        // Graceful fallback: subtle gradient already in CSS
        canvas.style.display = 'none';
    }
}

// ===================== HERO PARALLAX (mouse depth layers) =====================
function initHeroParallax() {
    const hero = document.getElementById('hero');
    const parallax = document.getElementById('hero-parallax');
    if (!hero || !parallax) return;

    const layers = parallax.querySelectorAll('.parallax-layer');
    if (!layers.length) return;

    // Different speeds for depth (bg slowest, fg fastest)
    const speeds = [0.12, 0.38, 0.72]; // bg, mid, fg

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;

    const onMouseMove = (e) => {
        const rect = hero.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) - 0.5;
        const y = ((e.clientY - rect.top) / rect.height) - 0.5;
        targetX = x;
        targetY = y;
    };

    hero.addEventListener('mousemove', onMouseMove, { passive: true });

    // Also allow slight effect when mouse leaves (return to center gently)
    hero.addEventListener('mouseleave', () => {
        targetX = 0;
        targetY = 0;
    }, { passive: true });

    // Smooth animation loop (independent of Three)
    const animateParallax = () => {
        // Lerp for buttery feel (Viktor Oddy style)
        currentX += (targetX - currentX) * 0.085;
        currentY += (targetY - currentY) * 0.085;

        layers.forEach((layer, i) => {
            const speed = speeds[i] || 0.3;
            const tx = currentX * speed * 55;   // horizontal travel in px
            const ty = currentY * speed * 32;
            const rot = i === 2 ? currentX * -4 : 0; // slight rotation on foreground only

            layer.style.transform = `translate(-50%, -50%) translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`;
        });

        requestAnimationFrame(animateParallax);
    };
    animateParallax();

    // Respect reduced motion users
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        layers.forEach(l => l.style.transition = 'none');
    }
}

// ===================== GALLERY CARDS + 3D TILT =====================
function createWorkCards() {
    const grid = document.getElementById('work-grid');
    grid.innerHTML = '';

    Object.values(GALLERY_DATA).forEach(data => {
        const card = document.createElement('div');
        card.className = 'work-card';
        card.dataset.key = data.key;

        const firstImg = data.images[0].url;

        card.innerHTML = `
            <div class="card-bg" style="background-image: url('${firstImg}')"></div>
            <div class="card-overlay">
                <div>
                    <h3>${data.title}</h3>
                    <div class="card-meta">${data.label}</div>
                    <p class="card-desc">${data.desc.split('.')[0]}.</p>
                </div>
            </div>
        `;

        card.addEventListener('click', () => expandGallery(data.key));

        // Beautiful 3D tilt on mouse move (no library)
        let raf = null;
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            const rotX = -y * 11;
            const rotY = x * 14;

            if (raf) cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                card.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
            });
        });

        card.addEventListener('mouseleave', () => {
            if (raf) cancelAnimationFrame(raf);
            card.style.transition = 'transform 0.65s var(--transition)';
            card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0)';
            setTimeout(() => {
                card.style.transition = 'transform 0.5s var(--transition), box-shadow 0.5s var(--transition), border-color 0.3s ease';
            }, 650);
        });

        grid.appendChild(card);
    });
}

// ===================== EXPAND / CONTRACT GALLERY =====================
function expandGallery(key) {
    const galleryView = document.getElementById('gallery-view');
    const workGrid = document.getElementById('work-grid');

    const data = GALLERY_DATA[key];
    if (!data) return;

    currentGalleryKey = key;
    currentGalleryImages = data.images;

    // Populate header
    document.getElementById('gallery-label').textContent = data.label;
    document.getElementById('gallery-title').textContent = data.title;
    document.getElementById('gallery-desc').textContent = data.desc;

    // Build beautiful thumbnail grid
    const thumbsContainer = document.getElementById('gallery-grid');
    thumbsContainer.innerHTML = '';

    data.images.forEach((img, index) => {
        const thumb = document.createElement('div');
        thumb.className = 'gallery-thumb';
        thumb.innerHTML = `
            <img src="${img.url}" alt="${img.caption}" loading="lazy">
            <div class="thumb-label">${img.caption}</div>
        `;

        thumb.addEventListener('click', () => {
            openThreeViewer(key, index);
        });

        thumbsContainer.appendChild(thumb);
    });

    // Show with smooth animation
    workGrid.classList.add('dimmed');
    galleryView.classList.remove('hidden');
    
    requestAnimationFrame(() => {
        galleryView.style.opacity = '0';
        galleryView.style.transform = 'translateY(30px)';
        galleryView.style.transition = 'opacity 0.55s var(--transition), transform 0.65s var(--transition)';
        
        requestAnimationFrame(() => {
            galleryView.style.opacity = '1';
            galleryView.style.transform = 'translateY(0)';
        });
    });

    setTimeout(() => {
        galleryView.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);

    const closeBtn = document.getElementById('gallery-close');
    closeBtn.onclick = () => contractGallery();
}

function contractGallery() {
    const galleryView = document.getElementById('gallery-view');
    const workGrid = document.getElementById('work-grid');

    galleryView.style.transition = 'opacity 0.45s ease, transform 0.55s var(--transition)';
    galleryView.style.opacity = '0';
    galleryView.style.transform = 'translateY(40px) scale(0.985)';

    setTimeout(() => {
        galleryView.classList.add('hidden');
        galleryView.style.opacity = '';
        galleryView.style.transform = '';
        galleryView.style.transition = '';

        workGrid.classList.remove('dimmed');

        const workSection = document.getElementById('work');
        if (workSection) {
            workSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 520);
}

// ===================== 3D PHOTO VIEWER (THE UNIQUE EXPERIENCE) =====================
async function openThreeViewer(galleryKey, imageIndex) {
    const viewer = document.getElementById('three-viewer');
    const canvas = document.getElementById('three-canvas');
    const data = GALLERY_DATA[galleryKey];
    if (!data) return;

    currentImageIndex = imageIndex;
    currentGalleryKey = galleryKey;

    viewer.classList.remove('hidden');

    updateViewerMeta();

    try {
        const THREE = await import('three');
        const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');

        disposeViewerThree();

        viewerRenderer = new THREE.WebGLRenderer({
            canvas,
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
        });
        viewerRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const rect = canvas.getBoundingClientRect();
        const w = Math.max(rect.width, 800);
        const h = Math.max(rect.height, 620);
        viewerRenderer.setSize(w, h);

        viewerScene = new THREE.Scene();
        viewerScene.fog = new THREE.Fog(0x050505, 12, 38);

        viewerCamera = new THREE.PerspectiveCamera(48, w / h, 0.2, 60);
        viewerCamera.position.set(0, 0, 5.8);

        const amb = new THREE.AmbientLight(0x222222, 0.7);
        viewerScene.add(amb);

        const key = new THREE.DirectionalLight(0xffffff, 1.4);
        key.position.set(6, 9, 5);
        viewerScene.add(key);

        const fill = new THREE.DirectionalLight(0xaaccff, 0.45);
        fill.position.set(-7, -2, 8);
        viewerScene.add(fill);

        const rim = new THREE.DirectionalLight(0xfff0cc, 0.55);
        rim.position.set(-3, 4, -9);
        viewerScene.add(rim);

        const floorGeo = new THREE.PlaneGeometry(22, 22);
        const floorMat = new THREE.MeshPhongMaterial({
            color: 0x0a0a0a,
            shininess: 4,
            specular: 0x111111
        });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -2.6;
        viewerScene.add(floor);

        await createPhotoPlane(THREE, data.images[imageIndex].url);

        viewerControls = new OrbitControls(viewerCamera, viewerRenderer.domElement);
        viewerControls.enableDamping = true;
        viewerControls.dampingFactor = 0.085;
        viewerControls.minDistance = 1.8;
        viewerControls.maxDistance = 18;
        viewerControls.maxPolarAngle = Math.PI * 0.92;
        viewerControls.minPolarAngle = Math.PI * 0.08;
        viewerControls.autoRotate = true;
        viewerControls.autoRotateSpeed = 0.22;
        viewerControls.target.set(0, 0.1, 0);

        viewerControls.addEventListener('start', () => { viewerIsUserInteracting = true; });
        viewerControls.addEventListener('end', () => { 
            viewerIsUserInteracting = false; 
            setTimeout(() => { if (viewerControls) viewerControls.autoRotate = true; }, 1800);
        });

        canvas.addEventListener('dblclick', resetViewerView);

        window.addEventListener('keydown', viewerKeyHandler);

        const animateViewer = () => {
            viewerAnimationFrame = requestAnimationFrame(animateViewer);
            if (viewerControls) viewerControls.update();
            if (viewerRenderer && viewerScene && viewerCamera) {
                viewerRenderer.render(viewerScene, viewerCamera);
            }
        };
        animateViewer();

        const resizeViewer = () => {
            if (!viewerRenderer || !viewerCamera) return;
            const r = canvas.getBoundingClientRect();
            const nw = r.width || window.innerWidth * 0.9;
            const nh = r.height || window.innerHeight * 0.78;
            viewerCamera.aspect = nw / nh;
            viewerCamera.updateProjectionMatrix();
            viewerRenderer.setSize(nw, nh);
        };
        window.addEventListener('resize', resizeViewer, { once: false });

        viewer._resizeHandler = resizeViewer;

    } catch (err) {
        console.error('Failed to initialize Three.js viewer', err);
        alert('3D viewer failed to load. Please check your connection and try again.');
        viewer.classList.add('hidden');
    }

    document.getElementById('viewer-close').onclick = closeThreeViewer;
    document.getElementById('viewer-prev').onclick = () => changeViewerImage(-1);
    document.getElementById('viewer-next').onclick = () => changeViewerImage(1);
}

function updateViewerMeta() {
    const data = GALLERY_DATA[currentGalleryKey];
    const img = data.images[currentImageIndex];
    document.getElementById('viewer-category').textContent = data.label;
    document.getElementById('viewer-caption').textContent = img.caption;
}

async function createPhotoPlane(THREE, imageUrl) {
    if (!viewerScene) return;

    if (viewerPlane) {
        viewerScene.remove(viewerPlane);
        viewerPlane.geometry.dispose();
        if (viewerPlane.material.map) viewerPlane.material.map.dispose();
        viewerPlane.material.dispose();
        viewerPlane = null;
    }

    const textureLoader = new THREE.TextureLoader();
    
    return new Promise((resolve) => {
        textureLoader.load(imageUrl, (texture) => {
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.anisotropy = 8;

            const imgAspect = texture.image ? texture.image.width / texture.image.height : 1.5;
            const planeHeight = 4.2;
            const planeWidth = planeHeight * imgAspect;

            const geo = new THREE.PlaneGeometry(planeWidth, planeHeight, 1, 1);
            const mat = new THREE.MeshPhongMaterial({
                map: texture,
                shininess: 8,
                specular: 0x222222,
                side: THREE.DoubleSide
            });

            viewerPlane = new THREE.Mesh(geo, mat);
            viewerPlane.position.y = 0.15;
            viewerScene.add(viewerPlane);
            viewerPlane.rotation.y = 0.12;

            resolve();
        }, undefined, () => {
            const geo = new THREE.PlaneGeometry(5.5, 3.8);
            const mat = new THREE.MeshPhongMaterial({ color: 0x222222, shininess: 5 });
            viewerPlane = new THREE.Mesh(geo, mat);
            viewerScene.add(viewerPlane);
            resolve();
        });
    });
}

function changeViewerImage(direction) {
    const data = GALLERY_DATA[currentGalleryKey];
    if (!data) return;

    currentImageIndex = (currentImageIndex + direction + data.images.length) % data.images.length;
    const nextImg = data.images[currentImageIndex];

    updateViewerMeta();

    if (viewerPlane && viewerPlane.material && viewerPlane.material.map) {
        import('three').then(({ TextureLoader, SRGBColorSpace, PlaneGeometry }) => {
            const tl = new TextureLoader();
            tl.load(nextImg.url, (newTex) => {
                newTex.colorSpace = SRGBColorSpace;
                const oldTex = viewerPlane.material.map;
                viewerPlane.material.map = newTex;
                viewerPlane.material.needsUpdate = true;
                if (oldTex) oldTex.dispose();

                const aspect = (newTex.image && newTex.image.width) ? (newTex.image.width / newTex.image.height) : 1.5;
                const h = 4.2;
                viewerPlane.geometry.dispose();
                viewerPlane.geometry = new PlaneGeometry(h * aspect, h);
            });
        });
    } else {
        import('three').then((THREE) => createPhotoPlane(THREE, nextImg.url));
    }
}

function viewerKeyHandler(e) {
    if (document.getElementById('three-viewer').classList.contains('hidden')) return;

    if (e.key === 'Escape') {
        closeThreeViewer();
    } else if (e.key === 'ArrowLeft') {
        changeViewerImage(-1);
    } else if (e.key === 'ArrowRight') {
        changeViewerImage(1);
    }
}

function resetViewerView() {
    if (!viewerControls || !viewerCamera || !viewerPlane) return;
    viewerControls.reset();
    viewerCamera.position.set(0, 0.3, 5.8);
    viewerControls.target.set(0, 0.1, 0);
    viewerControls.update();
}

function disposeViewerThree() {
    if (viewerAnimationFrame) {
        cancelAnimationFrame(viewerAnimationFrame);
        viewerAnimationFrame = null;
    }
    if (viewerControls) {
        viewerControls.dispose();
        viewerControls = null;
    }
    if (viewerRenderer) {
        viewerRenderer.dispose();
        viewerRenderer = null;
    }
    if (viewerScene) {
        viewerScene.traverse(obj => {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
                if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
                else obj.material.dispose();
            }
        });
        viewerScene = null;
    }
    viewerPlane = null;
    viewerCamera = null;
    viewerIsUserInteracting = false;

    const canvas = document.getElementById('three-canvas');
    if (canvas) canvas.width = canvas.height = 0;

    window.removeEventListener('keydown', viewerKeyHandler);
}

function closeThreeViewer() {
    const viewer = document.getElementById('three-viewer');
    viewer.classList.add('hidden');

    disposeViewerThree();

    if (viewer._resizeHandler) {
        window.removeEventListener('resize', viewer._resizeHandler);
        viewer._resizeHandler = null;
    }
}

// ===================== LIGHTWEIGHT THREE.JS IN EXPERIMENTS (DECORATIVE) =====================
async function initExperimentMiniCanvases() {
    const minis = document.querySelectorAll('.exp-three-mini');
    if (!minis.length) return;

    try {
        const THREE = await import('three');

        minis.forEach((el, idx) => {
            const canvas = document.createElement('canvas');
            canvas.style.width = '100%';
            canvas.style.height = '100%';
            el.appendChild(canvas);

            const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
            renderer.setPixelRatio(Math.min(1.8, window.devicePixelRatio));

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 20);
            camera.position.z = 3.8;

            let mesh;
            if (idx === 0) {
                const geo = new THREE.IcosahedronGeometry(1.15, 1);
                const mat = new THREE.MeshPhongMaterial({ color: 0x00e5ff, shininess: 28, wireframe: true, transparent: true, opacity: 0.75 });
                mesh = new THREE.Mesh(geo, mat);
            } else {
                const geo = new THREE.TorusKnotGeometry(0.9, 0.28, 110, 16, 2, 3);
                const mat = new THREE.MeshPhongMaterial({ color: 0xd4af37, shininess: 40 });
                mesh = new THREE.Mesh(geo, mat);
            }
            scene.add(mesh);

            const light = new THREE.DirectionalLight(0xffffff, 0.9);
            light.position.set(3, 5, 4);
            scene.add(light);
            scene.add(new THREE.AmbientLight(0x222222, 0.6));

            let frame;
            const animate = () => {
                frame = requestAnimationFrame(animate);
                mesh.rotation.x += idx === 0 ? 0.0038 : 0.0062;
                mesh.rotation.y += idx === 0 ? 0.0055 : 0.0028;
                renderer.render(scene, camera);
            };
            animate();

            const resize = () => {
                const w = el.clientWidth || 300;
                const h = el.clientHeight || 180;
                renderer.setSize(w, h, false);
                camera.aspect = w / h;
                camera.updateProjectionMatrix();
            };
            new ResizeObserver(resize).observe(el);
            setTimeout(resize, 80);
        });
    } catch (e) {
        console.log('Mini Three.js decorative elements skipped:', e);
    }
}

// ===================== PORTRAIT 3D TILT =====================
function initPortraitTilt() {
    const portrait = document.getElementById('about-portrait');
    if (!portrait) return;

    portrait.addEventListener('mousemove', (e) => {
        const rect = portrait.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotY = x * 9;
        const rotX = -y * 9;
        portrait.style.transition = 'transform 0.1s ease-out';
        portrait.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });

    portrait.addEventListener('mouseleave', () => {
        portrait.style.transition = 'transform 0.7s cubic-bezier(0.23, 1.0, 0.32, 1)';
        portrait.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    });
}

// ===================== NAV + YEAR + INIT =====================
function initNav() {
    const nav = document.getElementById('nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const current = window.scrollY;
        if (current > 80) {
            nav.style.background = 'rgba(10,10,10,0.96)';
        } else {
            nav.style.background = 'rgba(10, 10, 10, 0.85)';
        }
        lastScroll = current;
    }, { passive: true });
}

function initYear() {
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
}

function initSmoothAnchorLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href').slice(1);
            const target = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// Main bootstrap
async function initPortfolio() {
    initYear();
    initNav();
    initSmoothAnchorLinks();

    // Generate interactive work cards
    createWorkCards();

    // Hero 3D (subtle ambient)
    await initHeroThree();

    // New premium mouse-driven parallax hero layers
    initHeroParallax();

    // Portrait interactive tilt
    initPortraitTilt();

    // Decorative Three.js in Experiments
    await initExperimentMiniCanvases();

    // Keyboard escape support for gallery view
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const viewer = document.getElementById('three-viewer');
            const gallery = document.getElementById('gallery-view');
            if (!viewer.classList.contains('hidden')) {
                closeThreeViewer();
            } else if (!gallery.classList.contains('hidden')) {
                contractGallery();
            }
        }
    });

    // Optional: Preload a couple of heavy images for snappier first gallery open
    const preload = new Image();
    preload.src = GALLERY_DATA.automotive.images[0].url;

    console.log('%c[Seth Coulter Portfolio] 3D-ready portfolio with parallax initialized.', 'color:#555');
}

// Kick everything off
window.addEventListener('DOMContentLoaded', initPortfolio);
