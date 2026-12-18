import {buildLanguages} from '../buildLanguages';
import {ConnectorConfig, Entity} from '../types';
import {DataSourceTypes} from 'shared/util/constants';
import {IntegrationType} from 'settings/components/data-source/types';
import {fetchStarredAccountsCounts} from 'shared/api/connector';

const SLUG = 'starred_accounts';

const displayName = Liferay.Language.get('starred-accounts');

const starredAccountsConfig: ConnectorConfig = {
	displayName,
	endpointPath: '/api/starred_accounts/{dataSourceId}',
	entities: [
		{
			entity: Entity.Accounts,
			fetchCounts: async (params) => {
				const {enriched, matched, synced} =
					await fetchStarredAccountsCounts(params);

				return [
					{
						label: Liferay.Language.get('items-synced'),
						value: synced,
					},
					{
						label: Liferay.Language.get('items-matched'),
						value: matched,
					},
					{
						label: Liferay.Language.get('accounts-enriched'),
						value: enriched,
					},
				];
			},
		},
	],
	hideConnectionStatus: true,
	integrationType: IntegrationType.Webhook,
	languages: {
		...buildLanguages(displayName),
		endpointHelper: Liferay.Language.get(
			'send-the-accounts-to-star-to-this-url-with-the-token-of-the-workspace'
		),
		endpointLabel: Liferay.Language.get('endpoint-url'),
	},
	requiresLDP: true,
	singleton: false,
	slug: SLUG,
	type: DataSourceTypes.StarredAccounts,
};

export default starredAccountsConfig;
