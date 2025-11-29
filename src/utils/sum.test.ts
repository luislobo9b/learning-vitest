import { sum } from "./sum.ts";

test("adds 1 + 2 to equal 3", () => {
	const RESULT = 3;
	expect(sum(1, 2)).toBe(RESULT);
});
