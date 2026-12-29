// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT License.
import { NamedFC } from 'common/react/named-fc';
import * as React from 'react';

export const ScanTimeoutWarning = NamedFC('ScanTimeoutWarning', () => (
    <div>
        The scan took too long to complete. Results may be incomplete. Try scanning the page again.
    </div>
));
