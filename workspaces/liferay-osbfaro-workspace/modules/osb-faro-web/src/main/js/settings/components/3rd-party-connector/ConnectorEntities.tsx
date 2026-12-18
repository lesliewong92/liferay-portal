import ClayIcon from 'shared/components/Icon';
import ClayList from '@clayui/list';
import ClaySticker from '@clayui/sticker';
import Label from '@clayui/label';
import React from 'react';
import {
	ConnectorEntityCount,
	ConnectorEntityDescriptor,
	ConnectorStatus,
} from './types';
import {getEntityDisplay} from './getEntityDisplay';
import {getLabelledCountsTotal} from './getLabelledCountsTotal';
import {NO_DATA_VALUE} from 'shared/util/constants';
import {sub} from 'shared/util/lang';
import {toLocale} from 'shared/util/numbers';

interface IConnectorEntitiesProps {
	connectorStatus?: ConnectorStatus;
	entities: ConnectorEntityDescriptor[];
	hideStatus?: boolean;
	labelledCounts?: {[entity: string]: ConnectorEntityCount[] | null};
	syncedCounts: {[entity: string]: number | undefined};
}

const LabelledCounts: React.FC<{
	labelledCounts: ConnectorEntityCount[] | null | undefined;
}> = ({labelledCounts}) => {
	if (labelledCounts === undefined) {
		return null;
	}

	if (labelledCounts === null) {
		return <ClayList.ItemText>{NO_DATA_VALUE}</ClayList.ItemText>;
	}

	return (
		<ClayList.ItemText>
			{labelledCounts.map(({label, value}, index) => (
				<React.Fragment key={label}>
					{index > 0 && <span className="mx-2">{'|'}</span>}

					<span>{`${toLocale(value)} ${label}`}</span>
				</React.Fragment>
			))}
		</ClayList.ItemText>
	);
};

const ConnectorEntities: React.FC<IConnectorEntitiesProps> = ({
	connectorStatus,
	entities,
	hideStatus = false,
	labelledCounts = {},
	syncedCounts,
}) => (
	<ClayList className="mb-0">
		{entities.map(({entity, fetchCounts}) => {
			const {icon, label} = getEntityDisplay(entity);
			const count = fetchCounts
				? getLabelledCountsTotal(labelledCounts[entity])
				: syncedCounts[entity];
			const configured =
				connectorStatus !== ConnectorStatus.Disconnected &&
				typeof count === 'number' &&
				count > 0;

			return (
				<ClayList.Item flex key={entity}>
					<ClayList.ItemField>
						<ClaySticker displayType="unstyled">
							<ClayIcon
								className="text-secondary"
								symbol={icon}
							/>
						</ClaySticker>
					</ClayList.ItemField>

					<ClayList.ItemField expand>
						<ClayList.ItemTitle>{label}</ClayList.ItemTitle>

						{fetchCounts ? (
							<LabelledCounts
								labelledCounts={labelledCounts[entity]}
							/>
						) : (
							typeof count === 'number' &&
							count >= 0 && (
								<ClayList.ItemText>
									{sub(
										Liferay.Language.get('x-items-synced'),
										[toLocale(count)]
									)}
								</ClayList.ItemText>
							)
						)}
					</ClayList.ItemField>

					{!hideStatus && (
						<ClayList.ItemField className="justify-content-center">
							<Label
								displayType={
									configured ? 'success' : 'secondary'
								}
								inverse
							>
								{configured
									? Liferay.Language.get('configured')
									: Liferay.Language.get('unconfigured')}
							</Label>
						</ClayList.ItemField>
					)}
				</ClayList.Item>
			);
		})}
	</ClayList>
);

export default ConnectorEntities;
