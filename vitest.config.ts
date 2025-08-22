import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		environment: 'jsdom',
		setupFiles: ['./test/setup/audio-mocks.ts'],
		coverage: {
			provider: 'v8'
		}
	}
});