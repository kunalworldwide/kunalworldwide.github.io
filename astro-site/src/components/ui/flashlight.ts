import {
  AmbientLight,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  Scene,
  WebGLRenderer,
} from 'three';

export function flashlight(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(240, 120, false);
  const scene = new Scene(),
    camera = new OrthographicCamera(-120, 120, 60, -60, 0.1, 600);
  camera.position.z = 320;
  const body = new Group();
  scene.add(body);
  const barrel = (
    x: number,
    len: number,
    start: number,
    end: number,
    color: string,
    shine = 0.4,
  ) => {
    const part = new Mesh(
      new CylinderGeometry(end, start, len, 48),
      new MeshStandardMaterial({ color, metalness: 0.52, roughness: shine }),
    );
    part.rotation.z = -Math.PI / 2;
    part.position.x = x + len / 2;
    body.add(part);
    return part;
  };
  const dark = '#253048',
    edge = '#465975';
  barrel(0, 4, 33, 33, '#ffe9ae').material.emissive = new Color('#fff3c8');
  barrel(4, 5, 34, 34, '#ffb944', 0.25);
  barrel(9, 17, 34, 32, dark);
  barrel(26, 30, 32, 19, dark);
  for (let j = 0; j < 5; j++)
    barrel(12 + j * 5, 2, 34 - j * 0.8, 34 - j * 0.8, edge);
  barrel(56, 126, 19, 19, dark);
  barrel(56, 22, 20, 20, '#9babc1');
  const key = barrel(0, 6, 8, 8, dark);
  key.rotation.z = 0;
  key.position.set(66, 20, 0);
  const light = barrel(0, 1, 5, 5, '#cbffe3');
  light.rotation.z = 0;
  light.position.set(66, 23.4, 0);
  barrel(78, 91, 21, 21, '#101727', 0.8);
  for (let j = 0; j < 16; j++) barrel(79 + j * 5.6, 3, 22, 22, dark, 0.68);
  barrel(169, 11, 22, 22, edge);
  barrel(180, 5, 22, 18, dark);
  barrel(185, 2, 11, 11, edge);
  const top = new DirectionalLight(0xfff2d8, 3.6),
    rim = new DirectionalLight(0x9dbdff, 3);
  top.position.set(1, 4, 2);
  rim.position.set(-1, -3, -1);
  scene.add(new AmbientLight(0xf0f6ff, 1.25), top, rim);
  body.position.x = -92;
  return {
    render(yaw: number) {
      body.rotation.y = -yaw;
      body.rotation.x = 0.52 + yaw;
      renderer.render(scene, camera);
    },
    dispose() {
      body.children.forEach((part) => {
        if (part instanceof Mesh) {
          part.geometry.dispose();
          part.material.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
