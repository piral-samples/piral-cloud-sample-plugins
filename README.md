# Piral Cloud Feed Service Plugin Samples

This repository contains sample implementations for the **new Piral Cloud Feed Service Plugin format**, introduced with **Piral Cloud 1.18.0** (January 2026).

The new format replaces the previous multi-file plugin structure with a much simpler approach: **a plugin is now just a CommonJS module contained in a single JavaScript file**.

The design intentionally mirrors the familiar pilet model from the Piral frontend ecosystem. This makes Feed Service plugins easier to write, maintain, test, and distribute.

## Getting Started

The samples in this repository are ordered by complexity and should be explored in sequence:

| Sample                     | Description                                                           |
| -------------------------- | --------------------------------------------------------------------- |
| `samples/01-simple`        | Minimal plugin showing the basic structure and lifecycle.             |
| `samples/02-custom-rule`   | Demonstrates how to register custom rules.                            |
| `samples/03-generator`     | Shows how to register custom generators.                              |
| `samples/04-sophisticated` | A more realistic plugin combining multiple capabilities and patterns. |

If you are new to the format, start with **01-simple** and continue through the remaining samples.

## Plugin Structure

A Feed Service plugin is a CommonJS module exporting the following API:

```ts
interface Plugin {
  meta: {
    name: string;
    version: string;
    author: string;
    icon?: string;
    description?: string;
  };

  setup: (service: FeedService) => Promise<void> | void;

  teardown?: (service: FeedService) => Promise<void> | void;
}
```

### Metadata

The `meta` section contains information displayed by Piral Cloud and used for identification.

```js
module.exports = {
  meta: {
    name: 'my-plugin',
    version: '1.0.0',
    author: 'Jane Doe',
    description: 'Example Feed Service plugin',
  },

  setup(service) {
    // plugin initialization
  },
};
```

### Setup

The `setup` function is called when the plugin is loaded.

This is where endpoints, rules, generators, and event handlers should be registered.

### Teardown

The optional `teardown` function is called before the plugin is unloaded.

Use it to unregister everything that was previously registered during setup.

## Feed Service API

The `setup` and `teardown` functions receive a `FeedService` instance.

```ts
interface FeedService {
  registerEndpoint(
    method: EndpointMethod,
    route: string,
    handler: EndpointHandler | RequestHandlerArray,
  ): void;

  unregisterEndpoint(
    method: EndpointMethod,
    route: string,
  ): void;

  registerRule(
    name: string,
    evaluator: RuleEvaluator,
  ): void;

  unregisterRule(
    name: string,
  ): void;

  registerGenerator(
    generator: GeneratorDefinition,
  ): void;

  unregisterGenerator(
    id: string,
  ): void;

  on(
    name: string,
    handler: (data: any) => void,
  ): void;

  off(
    name: string,
    handler: (data: any) => void,
  ): void;

  emit(
    name: string,
    data: any,
  ): void;
}
```

## Registering Endpoints

Endpoints can be added dynamically by using `registerEndpoint`.

```js
service.registerEndpoint('get', '/hello', {
  handler(req, res) {
    res.json({
      message: 'Hello World',
    });
  },
});
```

Supported endpoint methods:

```ts
type EndpointMethod =
  | 'get'
  | 'post'
  | 'put'
  | 'delete'
  | 'patch'
  | 'head'
  | 'options'
  | 'use';
```

Endpoint definitions support additional metadata:

```ts
interface EndpointHandler {
  documentation?: SwaggerDoc;
  data?: any;
  middleware?: Array<string | [string, ...Array<any>]>;
  handler: RequestHandler;
}
```

This allows plugins to contribute API documentation, middleware configuration, and endpoint-specific data.

## Registering Rules

Custom rules can be registered using `registerRule`.

```js
service.registerRule('isPremiumCustomer', async (req, flag) => {
  return req.user?.plan === 'premium';
});
```

Rule evaluators follow the signature:

```ts
type RuleEvaluator = (
  req: FeedServiceRequest,
  flag: RuleDefinition,
) => boolean | Promise<boolean>;
```

See **02-custom-rule** for a complete example.

## Registering Generators

Generators can be contributed using `registerGenerator`.

```js
service.registerGenerator({
  id: 'sample-generator',
  name: 'Sample Generator',
  generate() {
    // implementation
  },
});
```

Generator definitions require an identifier:

```ts
interface GeneratorDefinition {
  id: string;
  name: string;
  description: string;
  extension: string;
  steps: Array<GeneratorStep>;
  validate(input: GeneratorInput): Promise<boolean>;
  generate(input: GeneratorInput): Promise<Buffer>;
}

interface GeneratorInput {
  name: string;
  version: string;
  appShell: string;
  [field: string]: any;
}

interface GeneratorStep {
  name: string;
  description: string;
  value: GeneratorStepValue;
}

type GeneratorStepValue = GeneratorSingleStep | GeneratorMultiStep;

type GeneratorSingleStep = GeneratorStringStep | GeneratorBooleanStep | GeneratorNumberStep | GeneratorEnumStep;

interface GeneratorMultiStep {
  type: 'multi';
  schema: GeneratorSingleStep;
  default?: Array<any>;
  example?: Array<any>;
  minimum?: number;
  maximum?: number;
}

interface GeneratorStringStep {
  type: 'string';
  default?: string;
  example?: string;
}

interface GeneratorBooleanStep {
  type: 'boolean';
  default?: boolean;
  example?: boolean;
}

interface GeneratorNumberStep {
  type: 'number';
  default?: number;
  example?: number;
}

interface GeneratorEnumStep {
  type: 'enum';
  choices: Array<string>;
  default?: string;
  example?: string;
}
```

See **03-generator** for a focused example.

## Working with Events

Plugins can participate in the Feed Service event system.

```js
function handler(data) {
  console.log(data);
}

service.on('feed-created', handler);

// later

service.off('feed-created', handler);
```

Plugins can also emit custom events:

```js
service.emit('my-plugin:event', {
  timestamp: Date.now(),
});
```

## Recommended Pattern

A common pattern is to register everything during setup and clean up during teardown.

```js
module.exports = {
  meta: {
    name: 'example-plugin',
    version: '1.0.0',
    author: 'Example Author',
  },

  setup(service) {
    service.registerRule('myRule', evaluator);
    service.registerGenerator(generator);
    service.registerEndpoint('get', '/hello', endpoint);
  },

  teardown(service) {
    service.unregisterRule('myRule');
    service.unregisterGenerator(generator.id);
    service.unregisterEndpoint('get', '/hello');
  },
};
```

## Learning Path

The samples intentionally build on each other:

1. Explore **01-simple** to understand the plugin lifecycle and module structure.
2. Continue with **02-custom-rule** to learn rule registration.
3. Review **03-generator** to understand generator contributions.
4. Study **04-sophisticated** for a realistic production-style implementation.

Together these samples cover the complete surface area of the new Feed Service Plugin API and provide a practical starting point for building your own plugins.
