// THREE JS

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
  antialias: true,
  alpha: true
});

renderer.setSize(
  window.innerWidth,
  window.innerHeight
);

renderer.setPixelRatio(window.devicePixelRatio);

camera.position.setZ(30);

// Torus

const geometry = new THREE.TorusGeometry(
  10,
  3,
  16,
  100
);

const material =
new THREE.MeshStandardMaterial({
  color:0x00ffff,
  wireframe:true
});

const torus =
new THREE.Mesh(geometry,material);

scene.add(torus);

// Lights

const pointLight =
new THREE.PointLight(0x00ffff,2);

pointLight.position.set(20,20,20);

const ambientLight =
new THREE.AmbientLight(0xffffff,0.4);

scene.add(pointLight,ambientLight);

// Stars

function addStar(){

  const geometry =
  new THREE.SphereGeometry(0.25,24,24);

  const material =
  new THREE.MeshStandardMaterial({
    color:0xffffff
  });

  const star =
  new THREE.Mesh(geometry,material);

  const [x,y,z] = Array(3)
  .fill()
  .map(() => THREE.MathUtils.randFloatSpread(100));

  star.position.set(x,y,z);

  scene.add(star);

}

Array(400).fill().forEach(addStar);

// Animation

function animate(){

  requestAnimationFrame(animate);

  torus.rotation.x += 0.003;
  torus.rotation.y += 0.004;
  torus.rotation.z += 0.002;

  renderer.render(scene,camera);

}

animate();

// Mouse Interaction

window.addEventListener('mousemove',(e)=>{

  const mouseX =
  (e.clientX / window.innerWidth - 0.5) * 2;

  const mouseY =
  (e.clientY / window.innerHeight - 0.5) * 2;

  gsap.to(torus.rotation,{
    x:mouseY,
    y:mouseX,
    duration:1
  });

});

// Resize

window.addEventListener('resize',()=>{

  camera.aspect =
  window.innerWidth /
  window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

});

// Loader

window.addEventListener('load',()=>{

  gsap.to('.loader',{
    opacity:0,
    duration:1,
    delay:1,

    onComplete:()=>{

      document.querySelector('.loader')
      .style.display='none';

    }
  });

});

// Counter Animation

const counters =
document.querySelectorAll('[data-target]');

counters.forEach(counter=>{

  const update = ()=>{

    const target =
    +counter.getAttribute('data-target');

    const count =
    +counter.innerText;

    const increment =
    target / 100;

    if(count < target){

      counter.innerText =
      `${Math.ceil(count + increment)}`;

      setTimeout(update,20);

    } else {

      counter.innerText = target;

    }

  }

  update();

});

// GSAP Scroll Animations

gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray('.section')
.forEach(section=>{

  gsap.from(section,{

    opacity:0,
    y:100,
    duration:1.4,

    scrollTrigger:{
      trigger:section,
      start:'top 80%'
    }

  });

});

// Hero Animation

gsap.from('.hero-content',{

  opacity:0,
  y:100,
  duration:1.5

});