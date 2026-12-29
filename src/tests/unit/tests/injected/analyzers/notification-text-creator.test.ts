// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT License.

import { ScanIncompleteWarningId } from 'common/types/store-data/scan-incomplete-warnings';
import { UnifiedResult } from 'common/types/store-data/unified-data-interface';
import { NotificationTextCreator } from 'injected/analyzers/notification-text-creator';

describe('NotificationTextCreator', () => {
    let testSubject: NotificationTextCreator;
    let unifiedResultStub: UnifiedResult;
    const testScanIncompletewarnings: ScanIncompleteWarningId[] = [
        'missing-required-cross-origin-permissions',
    ];
    const congratsText =
        'Congratulations!\n\nNeeds review found no instances to review on this page.';
    const warningText =
        'There are iframes in the target page. Use FastPass or Assessment to provide additional permissions.\n';
    const noInstancesText = 'No instances to review found.';
    const instancesFoundText = 'Needs review found instances to review.';

    beforeEach(() => {
        testSubject = new NotificationTextCreator();
        unifiedResultStub = { ruleId: 'test id' } as UnifiedResult;
    });

    it('does not announce success when Needs review aborts', () => {
        expect(testSubject.needsReviewText([], ['scan-aborted'])).toBe(
            'The scan did not complete. Try scanning the page again.',
        );
    });

    it.each`
        unifiedResults                            | testScanWarnings                                 | expectedText
        ${undefined}                              | ${[]}                                            | ${congratsText}
        ${null}                                   | ${[]}                                            | ${congratsText}
        ${[]}                                     | ${[]}                                            | ${congratsText}
        ${undefined}                              | ${testScanIncompletewarnings}                    | ${warningText + noInstancesText}
        ${null}                                   | ${testScanIncompletewarnings}                    | ${warningText + noInstancesText}
        ${[]}                                     | ${testScanIncompletewarnings}                    | ${warningText + noInstancesText}
        ${[unifiedResultStub, unifiedResultStub]} | ${[]}                                            | ${instancesFoundText}
        ${[unifiedResultStub, unifiedResultStub]} | ${testScanIncompletewarnings}                    | ${warningText + instancesFoundText}
        ${[unifiedResultStub, unifiedResultStub]} | ${['unsupported-id' as ScanIncompleteWarningId]} | ${instancesFoundText}
    `(
        'generates text for needs review with results: $unifiedResults and warnings: $testScanWarnings',
        ({ unifiedResults, testScanWarnings, expectedText }) => {
            expect(testSubject.needsReviewText(unifiedResults, testScanWarnings)).toEqual(
                expectedText,
            );
        },
    );

    it.each`
        unifiedResults                            | testScanWarnings
        ${undefined}                              | ${[]}
        ${null}                                   | ${[]}
        ${[]}                                     | ${[]}
        ${undefined}                              | ${testScanIncompletewarnings}
        ${null}                                   | ${testScanIncompletewarnings}
        ${[]}                                     | ${testScanIncompletewarnings}
        ${[unifiedResultStub, unifiedResultStub]} | ${[]}
        ${[unifiedResultStub, unifiedResultStub]} | ${testScanIncompletewarnings}
        ${[unifiedResultStub, unifiedResultStub]} | ${['unsupported-id' as ScanIncompleteWarningId]}
    `(
        'generates null for automated checks with $unifiedResults and $testScanWarnings', // automated checks uses notifications generated from visualizationMessages.Common.ScanCompleted
        ({ unifiedResults, testScanWarnings }) => {
            expect(testSubject.automatedChecksText(unifiedResults, testScanWarnings)).toEqual(null);
        },
    );
});
