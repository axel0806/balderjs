
const [K, N] = (await input("K och N ? ")).trim().split(" ").map(Number)
let A: number[][] = []
for (let i = 1; i <= K; i++) {
  const rad = (await input(`Tärning ${i} ? `))trim().split(" ").map(Number)
  A.push(rad)
}



function compareDie(x: number[], y: number[]): number {

}
