/** Valid 3-column row layouts — each pattern's spans sum to 3. */
const ROW_PATTERNS: readonly (readonly number[])[] = [
	[1, 1, 1],
	[2, 1],
	[1, 2],
	[3],
];

/**
 * Assigns column spans for a bento grid so every row fills exactly 3 columns.
 * The first card is always full-width. Later rows cycle through varied patterns;
 * `seed` rotates the starting pattern so pages don't look identical.
 */
export function getBentoSpans(count: number, seed = 0): number[] {
	if (count <= 0) return [];

	const spans: number[] = [3];
	let remaining = count - 1;
	let patternIndex = ((seed % ROW_PATTERNS.length) + ROW_PATTERNS.length) % ROW_PATTERNS.length;

	while (remaining > 0) {
		const pattern = pickPattern(remaining, patternIndex);
		spans.push(...pattern);
		remaining -= pattern.length;
		patternIndex = (patternIndex + 1) % ROW_PATTERNS.length;
	}

	return spans;
}

function pickPattern(remaining: number, patternIndex: number): readonly number[] {
	if (remaining === 1) return [3];

	for (let i = 0; i < ROW_PATTERNS.length; i++) {
		const pattern = ROW_PATTERNS[(patternIndex + i) % ROW_PATTERNS.length];
		if (pattern.length > remaining) continue;
		// Prefer a 2-item row when exactly two cards are left (avoids two stacked full-width cards).
		if (remaining === 2 && pattern.length !== 2) continue;
		return pattern;
	}

	return [3];
}
