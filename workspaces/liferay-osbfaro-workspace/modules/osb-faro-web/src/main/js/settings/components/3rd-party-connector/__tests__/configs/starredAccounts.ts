import starredAccountsConfig from '../../configs/starredAccounts';
import {DataSourceTypes} from 'shared/util/constants';
import {Entity} from '../../types';
import {fetchStarredAccountsCounts} from 'shared/api/connector';
import {getConnectorEndpointURL} from '../../getConnectorEndpointURL';

jest.mock('shared/api/connector', () => ({
	fetchStarredAccountsCounts: jest.fn(),
}));

describe('starred accounts config', () => {
	beforeEach(() => {
		(fetchStarredAccountsCounts as jest.Mock).mockReset();
	});

	it('uses the starred_accounts slug', () => {
		expect(starredAccountsConfig.slug).toBe('starred_accounts');
	});

	it('uses the starred accounts data source type enum', () => {
		expect(starredAccountsConfig.type).toBe(
			DataSourceTypes.StarredAccounts
		);
		expect(DataSourceTypes.StarredAccounts).toBe('STARRED_ACCOUNTS');
	});

	it('is named Starred Accounts', () => {
		expect(starredAccountsConfig.displayName).toBe('Starred Accounts');
	});

	it('targets the starred accounts endpoint of the data source', () => {
		expect(
			getConnectorEndpointURL(starredAccountsConfig.endpointPath, '7')
		).toBe(`${window.location.origin}/api/starred_accounts/7`);
	});

	it('labels the endpoint URL as Endpoint URL', () => {
		expect(starredAccountsConfig.languages.endpointLabel).toBe(
			'Endpoint URL'
		);
	});

	it('allows several data sources per workspace', () => {
		expect(starredAccountsConfig.singleton).toBe(false);
	});

	it('requires LDP', () => {
		expect(starredAccountsConfig.requiresLDP).toBe(true);
	});

	it('leaves out the connection status', () => {
		expect(starredAccountsConfig.hideConnectionStatus).toBe(true);
	});

	it('exposes the Accounts entity with several counts', () => {
		expect(starredAccountsConfig.entities).toHaveLength(1);

		const [accounts] = starredAccountsConfig.entities;

		expect(accounts.entity).toBe(Entity.Accounts);
		expect(accounts.fetchCount).toBeUndefined();
		expect(typeof accounts.fetchCounts).toBe('function');
	});

	it('labels the synced, matched and enriched counts from one call', async () => {
		(fetchStarredAccountsCounts as jest.Mock).mockResolvedValue({
			enriched: 964,
			matched: 1102,
			synced: 1248,
		});

		const labelledCounts = await starredAccountsConfig.entities[0]
			.fetchCounts!({groupId: '42', id: '7'});

		expect(labelledCounts).toEqual([
			{label: 'Items Synced', value: 1248},
			{label: 'Items Matched', value: 1102},
			{label: 'Accounts Enriched', value: 964},
		]);
		expect(fetchStarredAccountsCounts).toHaveBeenCalledTimes(1);
		expect(fetchStarredAccountsCounts).toHaveBeenCalledWith({
			groupId: '42',
			id: '7',
		});
	});

	it('returns 0 for each count of a data source with no data', async () => {
		(fetchStarredAccountsCounts as jest.Mock).mockResolvedValue({
			enriched: 0,
			matched: 0,
			synced: 0,
		});

		const labelledCounts = await starredAccountsConfig.entities[0]
			.fetchCounts!({groupId: '42', id: '7'});

		expect(labelledCounts.map(({value}) => value)).toEqual([0, 0, 0]);
	});

	it('fails when the counts cannot be fetched', async () => {
		(fetchStarredAccountsCounts as jest.Mock).mockRejectedValue(
			new Error('error')
		);

		await expect(
			starredAccountsConfig.entities[0].fetchCounts!({
				groupId: '42',
				id: '7',
			})
		).rejects.toThrow('error');
	});
});
