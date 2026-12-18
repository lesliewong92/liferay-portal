import {ConnectorEntityCount} from './types';

export function getLabelledCountsTotal(
	labelledCounts: ConnectorEntityCount[] | null | undefined
): number {
	return (labelledCounts ?? []).reduce<number>(
		(sum, {value}) => sum + value,
		0
	);
}
