import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import tools from '../assets/js/tool-registry.js';
import { cues } from '../src/ui/sound-bank.mjs';
import { cueWav, renderCue, sampleRate } from '../src/ui/cue-wav.mjs';

test('every tool has a distinct take and finish, with headroom for overlapping cues', () => {
    for (const { id } of tools) {
        assert.ok(cues[id], id);
        assert.ok(cues['reward-' + id], id);
    }
    const seen = new Set();
    for (const [id, score] of Object.entries(cues)) {
        const samples = renderCue(score);
        const peak = samples.reduce((max, value) => Math.max(max, Math.abs(value)), 0);
        assert.ok(peak > .04 && peak < .48, id + ' peak ' + peak);
        assert.ok(samples.length < 1.2 * sampleRate, id);
        assert.ok(Math.abs(samples.at(-1)) < .0001, id);
        const hash = createHash('sha256').update(samples).digest('hex');
        assert.ok(!seen.has(hash), id);
        seen.add(hash);
    }
});

test('fallback WAV contains the full trophy shower and a valid mono PCM header', () => {
    const samples = renderCue(cues.cup);
    const wav = Buffer.from(cueWav(samples).split(',')[1], 'base64');
    assert.equal(wav.toString('ascii', 0, 4), 'RIFF');
    assert.equal(wav.readUInt32LE(4), wav.length - 8);
    assert.equal(wav.readUInt16LE(22), 1);
    assert.equal(wav.readUInt32LE(24), sampleRate);
    assert.equal(wav.readUInt16LE(34), 16);
    assert.equal(wav.readUInt32LE(40), wav.length - 44);
    assert.equal(wav.length, samples.length * 2 + 44);
    assert.ok(samples.subarray(sampleRate * .8).some(s => Math.abs(s) > .001));
});
