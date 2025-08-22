import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import './setup/audio-mocks';
import { startAudio, stopAudio } from '../src/audio';

let context: AudioContext | null = null;

describe('audio helpers', () => {
	beforeAll(async () => {
		const result = await startAudio();
		context = result.context;
	});

	afterAll(async () => {
		if (context) await stopAudio(context);
		context = null;
	});

	it('creates an AudioContext and analyser', async () => {
		expect(context).toBeTruthy();
		const analyser = (context as any).createAnalyser();
		expect(analyser).toBeTruthy();
	});

	it('provides a media stream with audio track', async () => {
		const res = await startAudio({ audio: true });
		expect(res.stream.getAudioTracks().length).toBeGreaterThan(0);
		await stopAudio(res.context);
	});
});