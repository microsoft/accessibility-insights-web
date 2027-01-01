// Copyright (c) Microsoft Corporation. All rights reserved.
// Licensed under the MIT License.
const jsdomModule = require('jest-environment-jsdom');
const JSDOMEnvironment = jsdomModule.TestEnvironment || jsdomModule;

const nodeGlobals = {
    fetch: typeof fetch === 'undefined' ? undefined : fetch,
    Request: typeof Request === 'undefined' ? undefined : Request,
    Response: typeof Response === 'undefined' ? undefined : Response,
    Headers: typeof Headers === 'undefined' ? undefined : Headers,
    ReadableStream: typeof ReadableStream === 'undefined' ? undefined : ReadableStream,
    WritableStream: typeof WritableStream === 'undefined' ? undefined : WritableStream,
    TransformStream: typeof TransformStream === 'undefined' ? undefined : TransformStream,
};

module.exports = class PlaywrightEnvironment extends JSDOMEnvironment {
    constructor(...args) {
        super(...args);
        for (const [name, value] of Object.entries(nodeGlobals)) {
            if (this.global[name] === undefined) {
                this.global[name] = value;
            }
        }
    }
};
