import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ViteUserConfig } from 'astro';

type Plugin = Extract<NonNullable<ViteUserConfig['plugins']>[number], { name: string }>;

const IMAGE_EXT = /\.(png|jpe?g|webp|avif|gif|tiff?)$/i;

interface AssetsPluginApi {
	markReferenced(fsPath: string): void;
}

function walk(dir: string, files: string[] = []): string[] {
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) walk(path, files);
		else if (IMAGE_EXT.test(entry.name)) files.push(path);
	}
	return files;
}

/**
 * Works around an Astro asset bug: byte-identical images in different folders
 * (e.g. a project screenshot reused as a blog cover) are emitted to the same
 * content-hashed `/_astro/*` file. Astro then deletes that file as an "unused
 * original" when only one copy is optimized with <Image>, breaking the copy
 * that is used directly (e.g. `img.src` in a React island).
 * Marking every duplicate as referenced keeps the original in the build.
 */
export function keepDuplicateImageOriginals(srcDir = 'src'): Plugin {
	return {
		name: 'keep-duplicate-image-originals',
		apply: 'build',
		buildStart() {
			const api = this.environment?.config.plugins.find((p) => p.name === 'astro:assets:esm')?.api as
				| AssetsPluginApi
				| undefined;
			if (!api) return;

			const byHash = new Map<string, string[]>();
			for (const file of walk(join(process.cwd(), srcDir))) {
				const hash = createHash('sha256').update(readFileSync(file)).digest('hex');
				byHash.set(hash, [...(byHash.get(hash) ?? []), file]);
			}

			for (const files of byHash.values()) {
				if (files.length > 1) for (const file of files) api.markReferenced(file);
			}
		},
	};
}
