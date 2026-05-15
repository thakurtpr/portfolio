// Minimal Three.js mock for Jest (jsdom has no WebGL).
// Only the symbols used directly in source files need to be present.

export class Vector3 {
  x: number;
  y: number;
  z: number;

  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  set(x: number, y: number, z: number) {
    this.x = x;
    this.y = y;
    this.z = z;
    return this;
  }

  copy(v: Vector3) {
    this.x = v.x;
    this.y = v.y;
    this.z = v.z;
    return this;
  }

  clone() {
    return new Vector3(this.x, this.y, this.z);
  }

  normalize() {
    return this;
  }

  add(v: Vector3) {
    this.x += v.x;
    this.y += v.y;
    this.z += v.z;
    return this;
  }

  multiplyScalar(_s: number) {
    return this;
  }

  setY(y: number) {
    this.y = y;
    return this;
  }

  lerp(_target: Vector3, _alpha: number) {
    return this;
  }
}

export class Mesh {}
export class Group {}
