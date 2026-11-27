let n = 286
while (true) {
	const value = triangleNum(n)
	if (isPentagonal(value) && isHexagonal(value)) {
		output(value)
		break
	}
	n++
}
