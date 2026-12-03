import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IntegrationCredentialsInputSchema,
  IntegrationFullSchema,
  IntegrationNangoManagedCredentialsInputSchema,
  IntegrationSchema,
  ListedNangoFunctionSchema,
} from '../components'

export const getIntegrations = os
  .route({
    method: 'GET',
    path: '/integrations',
    summary: 'List integrations',
    description: 'Returns a list of integrations',
    successDescription: 'Successfully returned an integration',
  })
  .output(type({ data: type(IntegrationSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntegrations = os
  .route({
    method: 'POST',
    path: '/integrations',
    summary: 'Create an integration',
    description: 'Create an integration',
    successDescription: 'Successfully created an integration',
  })
  .input(
    type({
      unique_key: type('string').describe(
        'A unique integration ID, which you will use in the other API calls to reference this integration.',
      ),
      provider: type('string').describe('The provider unique name.'),
      'display_name?': type('string').describe('The integration display name.'),
      'forward_webhooks?': type('boolean').describe(
        'Whether to forward webhooks received for this integration. Defaults to true.',
      ),
      'credentials?': type(IntegrationCredentialsInputSchema)
        .or(IntegrationNangoManagedCredentialsInputSchema)
        .describe(
          'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
        ),
      'integration_config?': type({ '[string]': 'string' }).describe(
        'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
      ),
      'custom?': type({ '[string]': 'string' }).describe(
        'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
      ),
    }),
  )
  .output(type({ data: IntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntegrationsQuickstart = os
  .route({
    method: 'POST',
    path: '/integrations/quickstart',
    summary: 'Create a quickstart integration',
    description:
      'Deprecated: use `POST /integrations` with `credentials: { "type": "NANGO_MANAGED" }` instead. Creates an integration that uses a Nango-managed OAuth app for providers that require a developer app. Returns a 400 error if no Nango-managed app is configured for the provider.\n',
    deprecated: true,
    successDescription: 'Successfully created an integration',
  })
  .input(
    type({
      unique_key: type('string').describe(
        'A unique integration ID, which you will use in the other API calls to reference this integration.',
      ),
      provider: type('string').describe('The provider unique name.'),
      'display_name?': type('string').describe('The integration display name.'),
      'forward_webhooks?': type('boolean').describe(
        'Whether to forward webhooks for this integration.',
      ),
    }),
  )
  .output(type({ data: IntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsUniqueKey = os
  .route({
    method: 'GET',
    path: '/integrations/{uniqueKey}',
    summary: 'Get an integration',
    description: 'Returns a specific integration',
    successDescription: 'Successfully returned an integration',
  })
  .input(
    type({
      uniqueKey: type('string'),
      'include?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'webhook' | 'credentials'").array(),
      ),
    }),
  )
  .output(type({ data: IntegrationFullSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIntegrationsUniqueKey = os
  .route({
    method: 'DELETE',
    path: '/integrations/{uniqueKey}',
    summary: 'Delete an integration',
    description: 'Deletes a specific integration.',
    successDescription: 'Successfully deleted an integration',
  })
  .input(type({ uniqueKey: type('string') }))
  .output(type({ success: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIntegrationsUniqueKey = os
  .route({
    method: 'PATCH',
    path: '/integrations/{uniqueKey}',
    summary: 'Edit an integration',
    description: 'Edit an integration',
    successDescription: 'Successfully updated an integration',
  })
  .input(
    type({
      uniqueKey: type('string'),
      'unique_key?': type('string').describe(
        'A unique integration ID, which you will use in the other API calls to reference this integration.',
      ),
      'display_name?': type('string').describe('The integration display name.'),
      'forward_webhooks?': type('boolean').describe(
        'Whether to forward webhooks received for this integration.',
      ),
      'credentials?': IntegrationCredentialsInputSchema,
      'integration_config?': type({ '[string]': 'string' }).describe(
        'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
      ),
      'custom?': type({ '[string]': 'string' }).describe(
        'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
      ),
    }),
  )
  .output(type({ data: IntegrationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsUniqueKeyFunctions = os
  .route({
    method: 'GET',
    path: '/integrations/{uniqueKey}/functions',
    summary: 'List functions',
    description:
      'Returns the functions available to an integration, including Nango catalog tools when available. Requires an API key with the `environment:functions:list` scope.',
    successDescription: "Successfully returned the integration's functions",
  })
  .input(
    type({
      uniqueKey: type('string'),
      'type?': type("'sync' | 'on-event' | 'tool'"),
      'search?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(
    type({
      data: type(ListedNangoFunctionSchema).array(),
      pagination: type({
        total: 'number.integer',
        page: 'number.integer',
        limit: 'number.integer',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsUniqueKeyFunctionsName = os
  .route({
    method: 'GET',
    path: '/integrations/{uniqueKey}/functions/{name}',
    summary: 'Get a function',
    description:
      'Returns a single function available to an integration, including HTTP-triggered tools and Nango catalog tools. Use the type filter to select a function type. Requires an API key with the `environment:functions:read` scope.',
    successDescription: 'Successfully returned the function',
  })
  .input(
    type({
      uniqueKey: type('string'),
      name: type('string'),
      'type?': type("'sync' | 'on-event' | 'tool'"),
    }),
  )
  .output(type({ data: ListedNangoFunctionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIntegrationsUniqueKeyFunctionsName = os
  .route({
    method: 'DELETE',
    path: '/integrations/{uniqueKey}/functions/{name}',
    summary: 'Delete a function',
    description:
      'Deletes a deployed function and enqueues its async teardown. Supports standalone native functions, tools, syncs, and deprecated actions. Functions managed by `nango deploy` (repo source) and catalog functions cannot be deleted through this endpoint. Requires an API key with the `environment:functions:delete` scope.',
    successDescription: 'Function deletion accepted',
  })
  .input(
    type({
      uniqueKey: type('string'),
      name: type('string'),
      type: type("'action' | 'sync' | 'tool' | 'function'"),
    }),
  )
  .output(type({ data: type({ success: 'boolean' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsUniqueKeyFunctionsNameCode = os
  .route({
    method: 'GET',
    path: '/integrations/{uniqueKey}/functions/{name}/code',
    summary: "Get a function's source code",
    description:
      'Returns the TypeScript source code of a function for a given integration. Requires an API key with the `environment:functions:read` scope.',
    successDescription: 'Successfully returned the function source code',
  })
  .input(
    type({
      uniqueKey: type('string'),
      name: type('string'),
      'type?': type("'sync' | 'on-event' | 'tool'"),
    }),
  )
  .output(
    type({
      type: type("'sync' | 'action' | 'on-event' | 'tool'").describe(
        'The function type. `action` is deprecated.',
      ),
      code: type('string').describe('The TypeScript source code of the function.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
