// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT License.
import { NamedFC } from 'common/react/named-fc';
import { scanAbortedMessage } from 'common/types/store-data/scan-incomplete-warnings';
import * as React from 'react';

export const ScanAbortedWarning = NamedFC('ScanAbortedWarning', () => (
    <div>{scanAbortedMessage}</div>
));
