export {};

class Vector {
	x: number;
	y: number;
	constructor(x: number, y: number) {
		this.x = x;
		this.y = y;
	}
	length(): number {
		return Math.sqrt(this.x ** 2 + this.y ** 2);
	}
	add(v: Vector): void {
		this.x += v.x;
		this.y += v.y;
	}
	subtract(v: Vector): void {
		this.x -= v.x;
		this.y -= v.y;
	}
	scale(n: number): void {
		this.x *= n;
		this.y *= n;
	}
	dot(v: Vector): number {
		return this.x * v.x + this.y * v.y;
	}
}

const netanyahu = await fetchImage("/netanyahu.png");

export class Entity {
	constructor(
		public x: number,
		public y: number,
		//		public mass?: number,
		public velocity: Vector = new Vector(1, 0),
		public image: HTMLImageElement = netanyahu,
	) {}

	update(): void {
		this.x += this.velocity.x;
		this.y += this.velocity.y;
		drawImage(this.image, this.x, this.y, 50, 50);
	}
}

const N = 5;
let A = new Array();

for (let i = 0; i < N; i++) {
	const E = new Entity(
		100,
		100 + 100 * i,
		new Vector(randomNumber(-2, 2, 0.1), randomNumber(-2, 2, 0.1)),
	);
	A.push(E);
}

update = () => {
	clear();
	for (let i = 0; i < N; i++) {
		A[i].update();
	}
};
