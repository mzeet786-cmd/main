export type StartAudioResult = {
	stream: MediaStream;
	context: AudioContext;
	analyser: AnalyserNode;
};

export async function startAudio(inputConstraints: MediaStreamConstraints = { audio: true }): Promise<StartAudioResult> {
	if (!navigator.mediaDevices?.getUserMedia) {
		throw new Error('getUserMedia not available');
	}
	const stream = await navigator.mediaDevices.getUserMedia(inputConstraints);
	const Ctor = (globalThis as any).AudioContext || (globalThis as any).webkitAudioContext;
	if (!Ctor) {
		throw new Error('AudioContext not available');
	}
	const context: AudioContext = new Ctor();
	const source = (context as any).createMediaStreamSource(stream);
	const analyser = context.createAnalyser();
	source.connect(analyser);
	return { stream, context, analyser };
}

export function stopAudio(ctx: AudioContext) {
	return ctx.close();
}