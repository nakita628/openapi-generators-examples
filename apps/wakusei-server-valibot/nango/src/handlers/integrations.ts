import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.object({ data: v.array(IntegrationSchema) }))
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
    v.object({
      unique_key: v.pipe(
        v.string(),
        v.description(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
      ),
      provider: v.pipe(v.string(), v.description('The provider unique name.')),
      display_name: v.optional(v.pipe(v.string(), v.description('The integration display name.'))),
      forward_webhooks: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to forward webhooks received for this integration. Defaults to true.',
          ),
        ),
      ),
      credentials: v.optional(
        v.pipe(
          v.union([
            IntegrationCredentialsInputSchema,
            IntegrationNangoManagedCredentialsInputSchema,
          ]),
          v.description(
            'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
          ),
        ),
      ),
      integration_config: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
          ),
        ),
      ),
      custom: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ data: IntegrationSchema }))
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
    v.object({
      unique_key: v.pipe(
        v.string(),
        v.description(
          'A unique integration ID, which you will use in the other API calls to reference this integration.',
        ),
      ),
      provider: v.pipe(v.string(), v.description('The provider unique name.')),
      display_name: v.optional(v.pipe(v.string(), v.description('The integration display name.'))),
      forward_webhooks: v.optional(
        v.pipe(v.boolean(), v.description('Whether to forward webhooks for this integration.')),
      ),
    }),
  )
  .output(v.object({ data: IntegrationSchema }))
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
    v.object({
      uniqueKey: v.string(),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['webhook', 'credentials'])),
        ),
      ),
    }),
  )
  .output(v.object({ data: IntegrationFullSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIntegrationsUniqueKey = os
  .route({
    method: 'DELETE',
    path: '/integrations/{uniqueKey}',
    summary: 'Delete an integration',
    description: 'Deletes a specific integration.',
    successDescription: 'Successfully deleted an integration',
  })
  .input(v.object({ uniqueKey: v.string() }))
  .output(v.object({ success: v.boolean() }))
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
    v.object({
      uniqueKey: v.string(),
      unique_key: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
          ),
        ),
      ),
      display_name: v.optional(v.pipe(v.string(), v.description('The integration display name.'))),
      forward_webhooks: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether to forward webhooks received for this integration.'),
        ),
      ),
      credentials: v.optional(IntegrationCredentialsInputSchema),
      integration_config: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
          ),
        ),
      ),
      custom: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ data: IntegrationSchema }))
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
    v.object({
      uniqueKey: v.string(),
      type: v.optional(v.picklist(['sync', 'on-event', 'tool'])),
      search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      data: v.array(ListedNangoFunctionSchema),
      pagination: v.object({
        total: v.pipe(v.number(), v.integer()),
        page: v.pipe(v.number(), v.integer()),
        limit: v.pipe(v.number(), v.integer()),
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
    v.object({
      uniqueKey: v.string(),
      name: v.string(),
      type: v.optional(v.picklist(['sync', 'on-event', 'tool'])),
    }),
  )
  .output(v.object({ data: ListedNangoFunctionSchema }))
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
    v.object({
      uniqueKey: v.string(),
      name: v.string(),
      type: v.picklist(['action', 'sync', 'tool', 'function']),
    }),
  )
  .output(v.object({ data: v.object({ success: v.boolean() }) }))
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
    v.object({
      uniqueKey: v.string(),
      name: v.string(),
      type: v.optional(v.picklist(['sync', 'on-event', 'tool'])),
    }),
  )
  .output(
    v.object({
      type: v.pipe(
        v.picklist(['sync', 'action', 'on-event', 'tool']),
        v.description('The function type. `action` is deprecated.'),
      ),
      code: v.pipe(v.string(), v.description('The TypeScript source code of the function.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
