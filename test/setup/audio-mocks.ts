// Minimal, pragmatic audio mocks for Node test environment

// Mock for window and navigator if missing (jsdom provides window)
if (typeof globalThis.navigator === 'undefined') {
	(globalThis as any).navigator = {} as any;
}

// mediaDevices and getUserMedia
if (!(globalThis.navigator as any).mediaDevices) {
	(globalThis.navigator as any).mediaDevices = {} as any;
}

if (typeof (globalThis.navigator as any).mediaDevices.getUserMedia !== 'function') {
	(globalThis.navigator as any).mediaDevices.getUserMedia = async (constraints?: MediaStreamConstraints) => {
		const tracks: MediaStreamTrack[] = [];
		if (constraints?.audio) {
			tracks.push(new MediaStreamTrack());
		}
		return new MediaStream(tracks);
	};
}

// Basic MediaStream and MediaStreamTrack mocks if missing
if (typeof (globalThis as any).MediaStreamTrack !== 'function') {
	class FakeMediaStreamTrack {
		kind: string;
		enabled: boolean;
		muted: boolean;
		id: string;
		label: string;
		constructor(kind: 'audio' | 'video' = 'audio') {
			this.kind = kind;
			this.enabled = true;
			this.muted = false;
			this.id = `track_${Math.random().toString(36).slice(2)}`;
			this.label = '';
		}
		stop() {/* noop */}
	}
	(globalThis as any).MediaStreamTrack = FakeMediaStreamTrack as any;
}

if (typeof (globalThis as any).MediaStream !== 'function') {
	class FakeMediaStream {
		private _tracks: MediaStreamTrack[];
		id: string;
		active: boolean;
		constructor(tracks: MediaStreamTrack[] = []) {
			this._tracks = tracks;
			this.id = `stream_${Math.random().toString(36).slice(2)}`;
			this.active = true;
		}
		getTracks() { return this._tracks; }
		getAudioTracks() { return this._tracks.filter(t => (t as any).kind === 'audio'); }
		addTrack(track: MediaStreamTrack) { this._tracks.push(track); }
		removeTrack(track: MediaStreamTrack) { this._tracks = this._tracks.filter(t => t !== track); }
	}
	(globalThis as any).MediaStream = FakeMediaStream as any;
}

// Web Audio API mocks
if (typeof (globalThis as any).AudioContext !== 'function') {
	class FakeGainNode {
		context: any;
		gain = { value: 1 } as any;
		connect() { return this; }
		disconnect() {}
	}
	class FakeAnalyserNode {
		fftSize = 2048;
		smoothingTimeConstant = 0.8;
		connect() { return this; }
		disconnect() {}
		getByteTimeDomainData(array: Uint8Array) { array.fill(128); }
		getByteFrequencyData(array: Uint8Array) { array.fill(0); }
	}
	class FakeAudioContext {
		currentTime = 0;
		sampleRate = 44100;
		state: 'running' | 'suspended' | 'closed' = 'running';
		createMediaStreamSource() { return { connect() {}, disconnect() {} }; }
		createGain() { return new FakeGainNode(); }
		createAnalyser() { return new FakeAnalyserNode(); }
		resume = async () => { this.state = 'running'; };
		suspend = async () => { this.state = 'suspended'; };
		close = async () => { this.state = 'closed'; };
	}
	(globalThis as any).AudioContext = FakeAudioContext as any;
	(globalThis as any).webkitAudioContext = FakeAudioContext as any;
}

export {};