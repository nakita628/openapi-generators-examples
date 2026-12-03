import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      connectionId: v.optional(v.string()),
      search: v.optional(v.string()),
      endUserId: v.optional(v.string()),
      endUserOrganizationId: v.optional(v.string()),
      tags: v.optional(TagsSchema),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      connections: v.array(
        v.object({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The internal Nango ID used for the connection.'),
          ),
          connection_id: v.pipe(
            v.string(),
            v.description('The connection ID used to create the connection.'),
          ),
          provider: v.pipe(v.string(), v.description('The Nango API Configuration.')),
          provider_config_key: v.pipe(
            v.string(),
            v.description(
              'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
            ),
          ),
          created: v.pipe(v.string(), v.description('Connection creation date.')),
          metadata: v.pipe(
            v.union([v.object({}), v.null()]),
            v.description('Custom metadata attached to the connection'),
          ),
          tags: TagsSchema,
          errors: v.pipe(
            v.array(ConnectionErrorSchema),
            v.description(
              'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
            ),
          ),
          end_user: v.optional(
            v.pipe(v.union([ConnectionEndUserSchema, v.null()]), v.metadata({ deprecated: true })),
          ),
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
    v.object({
      provider_config_key: v.pipe(
        v.string(),
        v.description('The integration ID that you created on Nango.'),
      ),
      metadata: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            '(OAuth, required for some APIs) Metadata to be attached to the connection.',
          ),
        ),
      ),
      connection_id: v.optional(
        v.pipe(v.string(), v.description('The connection ID used to create the connection.')),
      ),
      connection_config: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
          ),
        ),
      ),
      credentials: v.pipe(
        v.union([
          OAuth1CredentialsSchema,
          OAuth2CredentialsSchema,
          BasicApiCredentialsSchema,
          ApiKeyCredentialsSchema,
          OAuth2ClientCredentialsSchema,
          UnauthCredentialsWithTypeSchema,
          TbaCredentialsSchema,
          v.strictObject({
            type: v.literal('APP'),
            app_id: v.string(),
            installation_id: v.string(),
          }),
        ]),
        v.description('The credentials to be attached to the connection.'),
      ),
      tags: v.optional(TagsSchema),
      end_user: v.optional(
        v.pipe(
          EndUserSchema,
          v.description('Deprecated, use tags instead'),
          v.metadata({ deprecated: true }),
        ),
      ),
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
    v.object({
      connectionId: v.string(),
      provider_config_key: v.string(),
      force_refresh: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      refresh_token: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      refresh_github_app_jwt_token: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ connectionId: v.string(), provider_config_key: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.object({
      connectionId: v.string(),
      provider_config_key: v.string(),
      tags: v.optional(TagsSchema),
      webhook_url_override: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
          ),
        ),
      ),
      end_user: v.optional(
        v.pipe(
          EndUserSchema,
          v.description('Deprecated, use tags instead'),
          v.metadata({ deprecated: true }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.object({
      connection_id: v.union([
        v.pipe(
          v.string(),
          v.description('The connection ID used to set the metadata on.'),
          v.metadata({ examples: ['connection-123'] }),
        ),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
          v.description(
            'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
      ]),
      provider_config_key: v.pipe(
        v.string(),
        v.description('The integration ID used to create the connection (aka Unique Key).'),
      ),
      metadata: v.object({}),
    }),
  )
  .output(
    v.partial(
      v.object({
        connection_id: v.union([
          v.pipe(
            v.string(),
            v.description(
              'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
            ),
            v.metadata({ examples: ['connection-123'] }),
          ),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
            v.description(
              'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            ),
          ),
        ]),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used to create the connection (aka Unique Key).'),
        ),
        metadata: v.object({}),
      }),
    ),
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
    v.object({
      connection_id: v.union([
        v.pipe(
          v.string(),
          v.description(
            'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
          ),
          v.metadata({ examples: ['connection-123'] }),
        ),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
          v.description(
            'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
          ),
        ),
      ]),
      provider_config_key: v.pipe(
        v.string(),
        v.description('The integration ID used to create the connection (aka Unique Key).'),
      ),
      metadata: v.object({}),
    }),
  )
  .output(
    v.partial(
      v.object({
        connection_id: v.union([
          v.pipe(
            v.string(),
            v.description(
              'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
            ),
            v.metadata({ examples: ['connection-123'] }),
          ),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['connection-123'] }))),
            v.description(
              'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            ),
          ),
        ]),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used to create the connection (aka Unique Key).'),
        ),
        metadata: v.object({}),
      }),
    ),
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
    v.object({
      connectionId: v.string(),
      name: v.string(),
      input: v.optional(
        v.pipe(
          v.any(),
          v.description("Input matching the tool's schema. Omit for tools that take no input."),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
