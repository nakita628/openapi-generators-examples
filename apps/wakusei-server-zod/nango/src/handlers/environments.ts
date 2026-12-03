import { os } from '@orpc/server'
import * as z from 'zod'

export const getEnvironments = os
  .route({
    method: 'GET',
    path: '/environments',
    summary: 'List environments',
    description:
      'List environments in the authenticated account. Optionally filter by an exact environment name.',
    successDescription: 'Successfully listed environments',
  })
  .input(
    z.object({
      name: z
        .string()
        .regex(/^[a-z0-9_-]+$/)
        .max(255)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(
        z.object({
          id: z.int().meta({ description: 'Numeric environment ID.', examples: [123] }),
          uuid: z
            .uuid()
            .meta({
              description:
                'Environment UUID. Use this in account-level API calls for this environment.',
              examples: ['123e4567-e89b-12d3-a456-426614174000'],
            }),
          name: z.string().meta({ description: 'The environment name.', examples: ['staging'] }),
          is_production: z
            .boolean()
            .meta({ description: 'Whether the environment is production.' }),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnvironments = os
  .route({
    method: 'POST',
    path: '/environments',
    summary: 'Create an environment',
    description: 'Create a new environment',
    successDescription: 'Successfully created an environment',
  })
  .input(
    z.strictObject({
      name: z
        .string()
        .regex(/^[a-z0-9_-]+$/)
        .max(255)
        .meta({
          description:
            'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
          examples: ['staging'],
        }),
      is_production: z
        .boolean()
        .meta({
          description:
            'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
        })
        .exactOptional(),
      callback_url: z
        .url()
        .meta({ description: 'Custom OAuth callback URL for this environment.' })
        .exactOptional(),
      hmac_key: z
        .string()
        .max(1000)
        .meta({
          description:
            'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
          deprecated: true,
        })
        .exactOptional(),
      hmac_enabled: z
        .boolean()
        .meta({
          description:
            'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
          deprecated: true,
        })
        .exactOptional(),
      slack_notifications: z
        .boolean()
        .meta({ description: 'Whether Slack notifications are enabled for this environment.' })
        .exactOptional(),
      otlp_endpoint: z
        .string()
        .meta({
          description:
            'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
        })
        .exactOptional(),
      otlp_headers: z
        .array(
          z.strictObject({ name: z.string().min(1).max(256), value: z.string().min(1).max(4000) }),
        )
        .max(100)
        .meta({
          description:
            'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
        })
        .exactOptional(),
      webhooks: z
        .strictObject({
          primary_url: z
            .string()
            .meta({
              description: 'First webhook destination. Use an empty string for no destination.',
            })
            .exactOptional(),
          secondary_url: z
            .string()
            .meta({
              description:
                'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
            })
            .exactOptional(),
          on_sync_completion_always: z
            .boolean()
            .default(true)
            .meta({
              description:
                'Send sync completion webhooks even when no records were added, updated, or deleted.',
            })
            .exactOptional(),
          on_auth_creation: z
            .boolean()
            .default(true)
            .meta({ description: 'Send webhooks when connections are created.' })
            .exactOptional(),
          on_auth_refresh_error: z
            .boolean()
            .default(true)
            .meta({ description: 'Send webhooks when refreshing connection credentials fails.' })
            .exactOptional(),
          on_sync_error: z
            .boolean()
            .default(true)
            .meta({ description: 'Send webhooks when sync functions fail.' })
            .exactOptional(),
          on_async_action_completion: z
            .boolean()
            .default(true)
            .meta({
              description: 'Send webhooks when deprecated asynchronous action functions complete.',
            })
            .exactOptional(),
          on_connection_deletion: z
            .boolean()
            .default(true)
            .meta({ description: 'Send webhooks when connections are deleted.' })
            .exactOptional(),
          signing_key: z
            .uuid()
            .meta({
              description:
                'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
              examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.object({
        id: z.int().meta({ examples: [123] }),
        uuid: z.uuid().meta({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
        name: z.string().meta({ examples: ['staging'] }),
        is_production: z.boolean(),
        callback_url: z.url(),
        slack_notifications: z.boolean(),
        otlp_endpoint: z.string().nullable(),
        otlp_headers: z.array(z.object({ name: z.string(), value: z.string() })),
        webhooks: z.object({
          primary_url: z.string().nullable(),
          secondary_url: z.string().nullable(),
          on_sync_completion_always: z.boolean().default(true),
          on_auth_creation: z.boolean().default(true),
          on_auth_refresh_error: z.boolean().default(true),
          on_sync_error: z.boolean().default(true),
          on_async_action_completion: z.boolean().default(true),
          on_connection_deletion: z.boolean().default(true),
          signing_key: z.uuid().meta({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvironmentsEnvironmentUuid = os
  .route({
    method: 'GET',
    path: '/environments/{environmentUuid}',
    summary: 'Get an environment',
    description: "Retrieve an environment's configuration.",
    successDescription: 'Successfully retrieved an environment',
  })
  .input(
    z.object({
      environmentUuid: z.uuid(),
      with_secrets: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.object({
        id: z.int().meta({ examples: [123] }),
        uuid: z.uuid().meta({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
        name: z.string().meta({ examples: ['staging'] }),
        is_production: z.boolean(),
        callback_url: z.url(),
        slack_notifications: z.boolean(),
        otlp_endpoint: z.string().nullable(),
        otlp_headers: z
          .array(z.object({ name: z.string(), value: z.string() }))
          .meta({ description: 'Only included when with_secrets=true.' })
          .exactOptional(),
        webhooks: z.object({
          primary_url: z.string().nullable(),
          secondary_url: z.string().nullable(),
          on_sync_completion_always: z.boolean(),
          on_auth_creation: z.boolean(),
          on_auth_refresh_error: z.boolean(),
          on_sync_error: z.boolean(),
          on_async_action_completion: z.boolean(),
          on_connection_deletion: z.boolean(),
          signing_key: z
            .string()
            .meta({
              description: 'Current webhook signing key. Only included when with_secrets=true.',
              examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
            })
            .exactOptional(),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnvironmentsEnvironmentUuid = os
  .route({
    method: 'DELETE',
    path: '/environments/{environmentUuid}',
    summary: 'Delete an environment',
    description: 'Delete an environment',
    successStatus: 204,
    successDescription: 'Successfully deleted the environment',
  })
  .input(z.object({ environmentUuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEnvironmentsEnvironmentUuid = os
  .route({
    method: 'PATCH',
    path: '/environments/{environmentUuid}',
    summary: 'Update an environment',
    description: 'Update an environment',
    successDescription: 'Successfully updated the environment.',
  })
  .input(
    z.object({
      environmentUuid: z.uuid(),
      name: z
        .string()
        .regex(/^[a-z0-9_-]+$/)
        .max(255)
        .meta({
          description:
            'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
          examples: ['staging'],
        })
        .exactOptional(),
      is_production: z
        .boolean()
        .meta({
          description:
            'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
        })
        .exactOptional(),
      callback_url: z
        .url()
        .meta({ description: 'Custom OAuth callback URL for this environment.' })
        .exactOptional(),
      slack_notifications: z
        .boolean()
        .meta({ description: 'Whether Slack notifications are enabled for this environment.' })
        .exactOptional(),
      otlp_endpoint: z
        .string()
        .meta({
          description:
            'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
        })
        .exactOptional(),
      otlp_headers: z
        .array(z.object({ name: z.string().min(1).max(256), value: z.string().min(1).max(4000) }))
        .max(100)
        .meta({
          description:
            'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
        })
        .exactOptional(),
      webhooks: z
        .strictObject({
          primary_url: z
            .string()
            .nullable()
            .meta({
              description:
                'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
            })
            .exactOptional(),
          secondary_url: z
            .string()
            .nullable()
            .meta({
              description:
                'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
            })
            .exactOptional(),
          on_sync_completion_always: z
            .boolean()
            .meta({
              description:
                'Send sync completion webhooks even when no records were added, updated, or deleted.',
            })
            .exactOptional(),
          on_auth_creation: z
            .boolean()
            .meta({ description: 'Send webhooks when connections are created.' })
            .exactOptional(),
          on_auth_refresh_error: z
            .boolean()
            .meta({ description: 'Send webhooks when refreshing connection credentials fails.' })
            .exactOptional(),
          on_sync_error: z
            .boolean()
            .meta({ description: 'Send webhooks when sync functions fail.' })
            .exactOptional(),
          on_async_action_completion: z
            .boolean()
            .meta({ description: 'Send webhooks when asynchronous action functions complete.' })
            .exactOptional(),
          on_connection_deletion: z
            .boolean()
            .meta({ description: 'Send webhooks when connections are deleted.' })
            .exactOptional(),
        })
        .meta({
          description: 'Partial webhook settings. Omitted fields retain their existing values.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ success: z.literal(true).meta({ examples: [true] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvironmentsEnvironmentUuidApiKeys = os
  .route({
    method: 'GET',
    path: '/environments/{environmentUuid}/api-keys',
    summary: 'List environment API keys',
    description: 'Returns a list of Environment API keys in an environment.',
    successDescription: 'Successfully listed Environment API keys',
  })
  .input(
    z.object({
      environmentUuid: z.uuid(),
      display_name: z.string().min(1).max(255).exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(
        z.object({
          id: z.int().meta({ description: 'Numeric API-key ID.', examples: [456] }),
          uuid: z
            .uuid()
            .meta({
              description: 'API-key UUID.',
              examples: ['123e4567-e89b-12d3-a456-426614174001'],
            }),
          display_name: z.string().meta({ examples: ['provisioned-ci'] }),
          scopes: z.array(z.string()),
          last_used_at: z.iso.datetime({ offset: true }).nullable(),
          created_at: z.iso.datetime({ offset: true }),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEnvironmentsEnvironmentUuidApiKeys = os
  .route({
    method: 'POST',
    path: '/environments/{environmentUuid}/api-keys',
    summary: 'Create an environment API key',
    description: 'Create a new environment API key',
    successDescription: 'Successfully created an Environment API key',
  })
  .input(
    z.object({
      environmentUuid: z.uuid(),
      display_name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: 'Display name for the key. Must be unique within the environment.',
          examples: ['provisioned-ci'],
        }),
      scopes: z
        .array(z.string())
        .min(1)
        .meta({
          description:
            'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
          examples: [['environment:deploy']],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.object({
        id: z.int().meta({ description: 'Numeric key ID.', examples: [456] }),
        uuid: z
          .uuid()
          .meta({
            description: 'API key UUID. Use this to delete the key later.',
            examples: ['123e4567-e89b-12d3-a456-426614174001'],
          }),
        display_name: z.string().meta({ examples: ['provisioned-ci'] }),
        scopes: z
          .array(z.string())
          .meta({
            description:
              'Scopes granted to the key. `environment:*` when no scopes were specified.',
            examples: [['environment:deploy']],
          }),
        secret: z
          .string()
          .meta({ description: 'The API key secret. Store it now; it is not returned again.' }),
        created_at: z.iso.datetime({ offset: true }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnvironmentsEnvironmentUuidApiKeysKeyUuid = os
  .route({
    method: 'GET',
    path: '/environments/{environmentUuid}/api-keys/{keyUuid}',
    summary: 'Get an environment API key',
    description: 'Retrieve an Environment API key, including its secret.',
    successDescription: 'Successfully retrieved the Environment API key',
  })
  .input(z.object({ environmentUuid: z.uuid(), keyUuid: z.uuid() }))
  .output(
    z.object({
      data: z.object({
        id: z.int().meta({ examples: [456] }),
        uuid: z.uuid().meta({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
        display_name: z.string().meta({ examples: ['provisioned-ci'] }),
        scopes: z.array(z.string()),
        secret: z.string().meta({ description: 'The Environment API-key secret.' }),
        last_used_at: z.iso.datetime({ offset: true }).nullable(),
        created_at: z.iso.datetime({ offset: true }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnvironmentsEnvironmentUuidApiKeysKeyUuid = os
  .route({
    method: 'DELETE',
    path: '/environments/{environmentUuid}/api-keys/{keyUuid}',
    summary: 'Delete an environment API key',
    description: 'Delete an environment API key',
    successDescription: 'Successfully deleted the Environment API key',
  })
  .input(z.object({ environmentUuid: z.uuid(), keyUuid: z.uuid() }))
  .output(z.object({ success: z.boolean().meta({ examples: [true] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEnvironmentsEnvironmentUuidApiKeysKeyUuid = os
  .route({
    method: 'PATCH',
    path: '/environments/{environmentUuid}/api-keys/{keyUuid}',
    summary: 'Update an environment API key',
    description:
      'Change the display name and/or scopes of an Environment API key. Requires an Account API key with the `account:environments:api_keys:update` scope.',
    successDescription: 'Successfully updated the Environment API key',
  })
  .input(
    z.object({
      environmentUuid: z.uuid(),
      keyUuid: z.uuid(),
      display_name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: 'New display name for the key. Must be unique within the environment.',
          examples: ['provisioned-ci'],
        })
        .exactOptional(),
      scopes: z
        .array(z.string())
        .min(1)
        .meta({
          description:
            "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
          examples: [['environment:deploy']],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.object({
        id: z.int().meta({ examples: [456] }),
        uuid: z.uuid().meta({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
        display_name: z.string().meta({ examples: ['provisioned-ci'] }),
        scopes: z.array(z.string()).meta({ examples: [['environment:deploy']] }),
        last_used_at: z.iso.datetime({ offset: true }).nullable(),
        created_at: z.iso.datetime({ offset: true }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
