const DATA_SOURCE_ID_PLACEHOLDER = '{dataSourceId}';

export function getConnectorEndpointURL(
	endpointPath: string,
	dataSourceId?: string
): string | undefined {
	if (!endpointPath.includes(DATA_SOURCE_ID_PLACEHOLDER)) {
		return `${window.location.origin}${endpointPath}`;
	}

	if (!dataSourceId) {
		return undefined;
	}

	return `${window.location.origin}${endpointPath.replace(
		DATA_SOURCE_ID_PLACEHOLDER,
		dataSourceId
	)}`;
}
