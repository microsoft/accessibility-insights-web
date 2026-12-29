// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT License.
import { render } from '@testing-library/react';
import { CommonInstancesSectionProps } from 'common/components/cards/common-instances-section-props';
import { VisualizationConfiguration } from 'common/configs/visualization-configuration';
import { NamedFC } from 'common/react/named-fc';
import { DisplayableVisualizationTypeData } from 'common/types/displayable-visualization-type-data';
import {
    ScanData,
    TestsEnabledState,
    VisualizationStoreData,
} from 'common/types/store-data/visualization-store-data';
import { DetailsViewActionMessageCreator } from 'DetailsView/actions/details-view-action-message-creator';
import {
    DetailsListIssuesView,
    DetailsListIssuesViewDeps,
    DetailsListIssuesViewProps,
} from 'DetailsView/components/details-list-issues-view';

import { IssuesTable } from 'DetailsView/components/issues-table';
import * as React from 'react';
import {
    expectMockedComponentPropsToMatchSnapshots,
    getMockComponentClassPropsForCall,
    mockReactComponents,
} from 'tests/unit/mock-helpers/mock-module-helpers';
import { IMock, Mock, MockBehavior } from 'typemoq';
import { exampleUnifiedStatusResults } from '../../common/components/cards/sample-view-model-data';

jest.mock('DetailsView/components/issues-table');

describe('DetailsListIssuesView', () => {
    mockReactComponents([IssuesTable]);
    let props: DetailsListIssuesViewProps;
    let getStoreDataMock: IMock<(data: TestsEnabledState) => ScanData>;
    let displayableDataStub: DisplayableVisualizationTypeData;
    let scanDataStub: ScanData;
    let visualizationStoreDataStub: VisualizationStoreData;
    let detailsViewActionMessageCreator: DetailsViewActionMessageCreator;

    beforeEach(() => {
        getStoreDataMock = Mock.ofInstance(() => null, MockBehavior.Strict);
        displayableDataStub = {
            title: 'test title',
            subtitle: <>test subtitle</>,
            adHoc: {
                toggleLabel: 'test toggle label',
            },
        } as DisplayableVisualizationTypeData;
        scanDataStub = {
            enabled: true,
        };
        visualizationStoreDataStub = {
            tests: {},
            scanning: 'test-scanning',
        } as VisualizationStoreData;
        detailsViewActionMessageCreator = {} as DetailsViewActionMessageCreator;

        props = {
            deps: {
                detailsViewActionMessageCreator,
                getProvider: () => {},
            } as DetailsListIssuesViewDeps,
            configuration: {
                getStoreData: getStoreDataMock.object,
                displayableData: displayableDataStub,
            } as VisualizationConfiguration,
            visualizationStoreData: visualizationStoreDataStub,
            cardsViewData: {
                cards: exampleUnifiedStatusResults,
                visualHelperEnabled: true,
                allCardsCollapsed: true,
            },
            instancesSection: NamedFC<CommonInstancesSectionProps>('test', _ => null),
            featureFlagStoreData: {},
        } as DetailsListIssuesViewProps;

        getStoreDataMock
            .setup(gsdm => gsdm(visualizationStoreDataStub.tests))
            .returns(() => scanDataStub)
            .verifiable();
    });

    it('should return issues table with scanning to false', () => {
        props.visualizationStoreData.scanning = null;

        const actual = render(<DetailsListIssuesView {...props} />);
        expectMockedComponentPropsToMatchSnapshots([IssuesTable]);
        verifyAll();
        expect(actual.asFragment()).toMatchSnapshot();
    });

    it.each(['scan-aborted', 'frame-skipped'] as const)(
        'shows available cards only for completed scans (%s)',
        warning => {
            props.visualizationStoreData.scanning = null;
            props.scanIncompleteWarnings = [warning];
            render(<DetailsListIssuesView {...props} />);
            expect(getMockComponentClassPropsForCall(IssuesTable).cardsViewData).toBe(
                warning === 'scan-aborted' ? null : props.cardsViewData,
            );
        },
    );

    function verifyAll(): void {
        getStoreDataMock.verifyAll();
    }
});
