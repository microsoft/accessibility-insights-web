// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT License.

export const scanAbortedMessage = 'The scan did not complete. Try scanning the page again.';

export type ScanIncompleteWarningId =
    | 'missing-required-cross-origin-permissions'
    | 'frame-skipped'
    | 'scan-aborted';
