import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ data: z.array(IntegrationSchema) }))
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
    z.object({
      unique_key: z
        .string()
        .meta({
          description:
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
        }),
      provider: z.string().meta({ description: 'The provider unique name.' }),
      display_name: z
        .string()
        .meta({ description: 'The integration display name.' })
        .exactOptional(),
      forward_webhooks: z
        .boolean()
        .meta({
          description:
            'Whether to forward webhooks received for this integration. Defaults to true.',
        })
        .exactOptional(),
      credentials: z
        .xor([IntegrationCredentialsInputSchema, IntegrationNangoManagedCredentialsInputSchema])
        .meta({
          description:
            'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
        })
        .exactOptional(),
      integration_config: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
        })
        .exactOptional(),
      custom: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: IntegrationSchema }))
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
    z.object({
      unique_key: z
        .string()
        .meta({
          description:
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
        }),
      provider: z.string().meta({ description: 'The provider unique name.' }),
      display_name: z
        .string()
        .meta({ description: 'The integration display name.' })
        .exactOptional(),
      forward_webhooks: z
        .boolean()
        .meta({ description: 'Whether to forward webhooks for this integration.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: IntegrationSchema }))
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
    z.object({
      uniqueKey: z.string(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['webhook', 'credentials'])),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: IntegrationFullSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIntegrationsUniqueKey = os
  .route({
    method: 'DELETE',
    path: '/integrations/{uniqueKey}',
    summary: 'Delete an integration',
    description: 'Deletes a specific integration.',
    successDescription: 'Successfully deleted an integration',
  })
  .input(z.object({ uniqueKey: z.string() }))
  .output(z.object({ success: z.boolean() }))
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
    z.object({
      uniqueKey: z.string(),
      unique_key: z
        .string()
        .meta({
          description:
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
        })
        .exactOptional(),
      display_name: z
        .string()
        .meta({ description: 'The integration display name.' })
        .exactOptional(),
      forward_webhooks: z
        .boolean()
        .meta({ description: 'Whether to forward webhooks received for this integration.' })
        .exactOptional(),
      credentials: IntegrationCredentialsInputSchema.exactOptional(),
      integration_config: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
        })
        .exactOptional(),
      custom: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: IntegrationSchema }))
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
    z.object({
      uniqueKey: z.string(),
      type: z.enum(['sync', 'on-event', 'tool']).exactOptional(),
      search: z.string().min(1).max(255).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(ListedNangoFunctionSchema),
      pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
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
    z.object({
      uniqueKey: z.string(),
      name: z.string(),
      type: z.enum(['sync', 'on-event', 'tool']).exactOptional(),
    }),
  )
  .output(z.object({ data: ListedNangoFunctionSchema }))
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
    z.object({
      uniqueKey: z.string(),
      name: z.string(),
      type: z.enum(['action', 'sync', 'tool', 'function']),
    }),
  )
  .output(z.object({ data: z.object({ success: z.boolean() }) }))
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
    z.object({
      uniqueKey: z.string(),
      name: z.string(),
      type: z.enum(['sync', 'on-event', 'tool']).exactOptional(),
    }),
  )
  .output(
    z.object({
      type: z
        .enum(['sync', 'action', 'on-event', 'tool'])
        .meta({ description: 'The function type. `action` is deprecated.' }),
      code: z.string().meta({ description: 'The TypeScript source code of the function.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
