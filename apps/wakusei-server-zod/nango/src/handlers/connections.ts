import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiKeyCredentialsSchema,
  BasicApiCredentialsSchema,
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  ConnectionFullSchema,
  EndUserSchema,
  OAuth1CredentialsSchema,
  OAuth2ClientCredentialsSchema,
  OAuth2CredentialsSchema,
  TagsSchema,
  TbaCredentialsSchema,
  UnauthCredentialsWithTypeSchema,
} from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    summary: 'List connections',
    description: 'Returns a list of connections without credentials',
    successDescription: 'Successfully returned a list of connections',
  })
  .input(
    z.object({
      connectionId: z.string().exactOptional(),
      search: z.string().exactOptional(),
      endUserId: z.string().exactOptional(),
      endUserOrganizationId: z.string().exactOptional(),
      tags: TagsSchema.exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      connections: z.array(
        z.object({
          id: z.int().meta({ description: 'The internal Nango ID used for the connection.' }),
          connection_id: z
            .string()
            .meta({ description: 'The connection ID used to create the connection.' }),
          provider: z.string().meta({ description: 'The Nango API Configuration.' }),
          provider_config_key: z
            .string()
            .meta({
              description:
                'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
            }),
          created: z.string().meta({ description: 'Connection creation date.' }),
          metadata: z
            .union([z.object({}), z.null()])
            .meta({ description: 'Custom metadata attached to the connection' }),
          tags: TagsSchema,
          errors: z
            .array(ConnectionErrorSchema)
            .meta({
              description:
                'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
            }),
          end_user: z
            .union([ConnectionEndUserSchema, z.null()])
            .meta({ deprecated: true })
            .exactOptional(),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnections = os
  .route({
    method: 'POST',
    path: '/connections',
    summary: 'Upsert a connection',
    description: 'Upserts a connection for which you already have credentials.',
    successDescription: 'Successfully created an integrations',
  })
  .input(
    z.object({
      provider_config_key: z
        .string()
        .meta({ description: 'The integration ID that you created on Nango.' }),
      metadata: z
        .object({})
        .meta({
          description: '(OAuth, required for some APIs) Metadata to be attached to the connection.',
        })
        .exactOptional(),
      connection_id: z
        .string()
        .meta({ description: 'The connection ID used to create the connection.' })
        .exactOptional(),
      connection_config: z
        .object({})
        .meta({
          description:
            '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
        })
        .exactOptional(),
      credentials: z
        .union([
          OAuth1CredentialsSchema,
          OAuth2CredentialsSchema,
          BasicApiCredentialsSchema,
          ApiKeyCredentialsSchema,
          OAuth2ClientCredentialsSchema,
          UnauthCredentialsWithTypeSchema,
          TbaCredentialsSchema,
          z.strictObject({
            type: z.literal('APP'),
            app_id: z.string(),
            installation_id: z.string(),
          }),
        ])
        .meta({ description: 'The credentials to be attached to the connection.' }),
      tags: TagsSchema.exactOptional(),
      end_user: EndUserSchema.meta({
        description: 'Deprecated, use tags instead',
        deprecated: true,
      }).exactOptional(),
    }),
  )
  .output(ConnectionFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsConnectionId = os
  .route({
    method: 'GET',
    path: '/connections/{connectionId}',
    summary: 'Get a connection',
    description: 'Returns a specific connection with credentials',
    successDescription: 'Successfully returned a connection',
  })
  .input(
    z.object({
      connectionId: z.string(),
      provider_config_key: z.string(),
      force_refresh: z.stringbool().exactOptional(),
      refresh_token: z.stringbool().exactOptional(),
      refresh_github_app_jwt_token: z.stringbool().exactOptional(),
    }),
  )
  .output(ConnectionFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectionsConnectionId = os
  .route({
    method: 'DELETE',
    path: '/connections/{connectionId}',
    summary: 'Delete a connection',
    description: 'Deletes a specific connection',
    successDescription: 'Successfully deleted an connection',
  })
  .input(z.object({ connectionId: z.string(), provider_config_key: z.string() }))
  .output(z.object({ success: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsConnectionId = os
  .route({
    method: 'PATCH',
    path: '/connections/{connectionId}',
    summary: 'Edit a connection',
    description: 'Edit a connection',
    successDescription: 'Successfully updated the connection',
  })
  .input(
    z.object({
      connectionId: z.string(),
      provider_config_key: z.string(),
      tags: TagsSchema.exactOptional(),
      webhook_url_override: z
        .string()
        .meta({
          description:
            "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
        })
        .exactOptional(),
      end_user: EndUserSchema.meta({
        description: 'Deprecated, use tags instead',
        deprecated: true,
      }).exactOptional(),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectionsMetadata = os
  .route({
    method: 'POST',
    path: '/connections/metadata',
    summary: 'Set connection metadata',
    description:
      'Set custom metadata for the connection or connections. If updating multiple connections pass in an array of connection ids instead of a string.',
    successStatus: 201,
    successDescription: 'Successfully set the metadata for the connections',
  })
  .input(
    z.object({
      connection_id: z.xor([
        z
          .string()
          .meta({
            description: 'The connection ID used to set the metadata on.',
            examples: ['connection-123'],
          }),
        z
          .array(z.string().meta({ examples: ['connection-123'] }))
          .meta({
            description:
              'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          }),
      ]),
      provider_config_key: z
        .string()
        .meta({
          description: 'The integration ID used to create the connection (aka Unique Key).',
        }),
      metadata: z.object({}),
    }),
  )
  .output(
    z.object({
      connection_id: z
        .xor([
          z
            .string()
            .meta({
              description:
                'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
              examples: ['connection-123'],
            }),
          z
            .array(z.string().meta({ examples: ['connection-123'] }))
            .meta({
              description:
                'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
        ])
        .exactOptional(),
      provider_config_key: z
        .string()
        .meta({ description: 'The integration ID used to create the connection (aka Unique Key).' })
        .exactOptional(),
      metadata: z.object({}).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionsMetadata = os
  .route({
    method: 'PATCH',
    path: '/connections/metadata',
    summary: 'Edit connection metadata',
    description:
      'Edit custom metadata for the connection or connections (only overrides specified properties, not the entire metadata). If updating multiple connections pass in an array of connection ids instead of a string.',
    successDescription: 'Successfully updated the metadata for the connections',
  })
  .input(
    z.object({
      connection_id: z.xor([
        z
          .string()
          .meta({
            description:
              'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
            examples: ['connection-123'],
          }),
        z
          .array(z.string().meta({ examples: ['connection-123'] }))
          .meta({
            description:
              'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          }),
      ]),
      provider_config_key: z
        .string()
        .meta({
          description: 'The integration ID used to create the connection (aka Unique Key).',
        }),
      metadata: z.object({}),
    }),
  )
  .output(
    z.object({
      connection_id: z
        .xor([
          z
            .string()
            .meta({
              description:
                'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
              examples: ['connection-123'],
            }),
          z
            .array(z.string().meta({ examples: ['connection-123'] }))
            .meta({
              description:
                'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
        ])
        .exactOptional(),
      provider_config_key: z
        .string()
        .meta({ description: 'The integration ID used to create the connection (aka Unique Key).' })
        .exactOptional(),
      metadata: z.object({}).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectionsConnectionIdToolsNameCalls = os
  .route({
    method: 'POST',
    path: '/connections/{connectionId}/tools/{name}/calls',
    summary: 'Call a tool',
    description:
      'Calls an enabled tool synchronously and returns its JSON output directly.\nRequires the `environment:tools:call` scope.\n',
    successDescription: "The tool's JSON output, returned directly without a data wrapper.",
  })
  .input(
    z.object({
      connectionId: z.string(),
      name: z.string(),
      input: z
        .any()
        .meta({
          description: "Input matching the tool's schema. Omit for tools that take no input.",
        })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
