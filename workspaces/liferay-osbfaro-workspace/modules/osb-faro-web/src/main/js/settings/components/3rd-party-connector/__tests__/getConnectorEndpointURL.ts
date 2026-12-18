import {getConnectorEndpointURL} from '../getConnectorEndpointURL';

describe('getConnectorEndpointURL', () => {
	it('returns the endpoint path on the window origin when the path has no data source ID', () => {
		expect(getConnectorEndpointURL('/api/acme_accounts', '123')).toBe(
			`${window.location.origin}/api/acme_accounts`
		);
	});

	it('returns the endpoint path on the window origin when the path has no data source ID and none is given', () => {
		expect(getConnectorEndpointURL('/api/acme_accounts')).toBe(
			`${window.location.origin}/api/acme_accounts`
		);
	});

	it('puts the data source ID into the endpoint path', () => {
		expect(
			getConnectorEndpointURL('/api/acme_accounts/{dataSourceId}', '123')
		).toBe(`${window.location.origin}/api/acme_accounts/123`);
	});

	it('returns undefined when the endpoint path needs a data source ID and none is given', () => {
		expect(
			getConnectorEndpointURL('/api/acme_accounts/{dataSourceId}')
		).toBeUndefined();
	});
});
