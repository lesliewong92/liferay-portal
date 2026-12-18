import {getLabelledCountsTotal} from '../getLabelledCountsTotal';

describe('getLabelledCountsTotal', () => {
	it('adds up the values of the labelled counts', () => {
		expect(
			getLabelledCountsTotal([
				{label: 'Items Synced', value: 1248},
				{label: 'Items Matched', value: 1102},
			])
		).toBe(2350);
	});

	it('returns 0 when every labelled count is 0', () => {
		expect(
			getLabelledCountsTotal([
				{label: 'Items Synced', value: 0},
				{label: 'Items Matched', value: 0},
			])
		).toBe(0);
	});

	it('returns 0 when the counts failed to load', () => {
		expect(getLabelledCountsTotal(null)).toBe(0);
	});

	it('returns 0 when the counts are not loaded yet', () => {
		expect(getLabelledCountsTotal(undefined)).toBe(0);
	});
});
