import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  ConnectionFullSchema,
  TagsSchema,
} from '../components'

export const getConnection = os
  .route({
    method: 'GET',
    path: '/connection',
    summary: 'List connections (deprecated)',
    description:
      'Returns a list of connections without credentials. This endpoint is deprecated, use the /connections endpoint instead.',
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

export const postConnection = os
  .route({
    method: 'POST',
    path: '/connection',
    summary: 'Add a connection (deprecated)',
    description:
      'Adds a connection for which you already have credentials. This endpoint is deprecated, use the /connections endpoint instead.',
    successDescription: 'Successfully created an integrations',
  })
  .input(
    v.object({
      connection_id: v.optional(
        v.pipe(v.string(), v.description('The connection ID used to create the connection.')),
      ),
      provider_config_key: v.pipe(
        v.string(),
        v.description('The integration ID that you created on Nango.'),
      ),
      access_token: v.optional(
        v.pipe(v.string(), v.description('(OAuth 2, required) Existing access token.')),
      ),
      refresh_token: v.optional(
        v.pipe(
          v.string(),
          v.description('(OAuth 2, optional) Pass the refresh token if you have it.'),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('(OAuth 2, optional) Safer and preferred.'),
        ),
      ),
      expires_in: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('(OAuth 2, optional) In seconds.')),
      ),
      no_expiration: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
          ),
        ),
      ),
      oauth_client_id_override: v.optional(
        v.pipe(
          v.string(),
          v.description("(OAuth2, optional) Override the integration's OAuth client id"),
        ),
      ),
      oauth_client_secret_override: v.optional(
        v.pipe(
          v.string(),
          v.description("(OAuth2, optional) Override the integration's OAuth client secret"),
        ),
      ),
      oauth_token: v.optional(
        v.pipe(
          v.string(),
          v.description('(OAuth 1, required) The client token to be attached to the connection.'),
        ),
      ),
      oauth_token_secret: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '(OAuth 1, required) The client token secret to be attached to the connection.',
          ),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            '(OAuth, required for some APIs) Metadata to be attached to the connection.',
          ),
        ),
      ),
      connection_config: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
          ),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.string(),
          v.description('(Basic, required) username to be attached to the connection.'),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description('(Basic, required) password to be attached to the connection.'),
        ),
      ),
      api_key: v.optional(
        v.pipe(
          v.string(),
          v.description('(API Key, required) API key to be attached to the connection.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionConnectionId = os
  .route({
    method: 'GET',
    path: '/connection/{connectionId}',
    summary: 'Get a connection (deprecated)',
    description:
      'Returns a specific connection with credentials. This endpoint is deprecated, use the /connections/{connectionId} endpoint instead.',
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
    }),
  )
  .output(ConnectionFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectionConnectionId = os
  .route({
    method: 'DELETE',
    path: '/connection/{connectionId}',
    summary: 'Delete a connection (deprecated)',
    description:
      'Deletes a specific connection. This endpoint is deprecated, use the /connections/{connectionId} endpoint instead.',
    successDescription: 'Successfully deleted an connection',
  })
  .input(v.object({ connectionId: v.string(), provider_config_key: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectionMetadata = os
  .route({
    method: 'POST',
    path: '/connection/metadata',
    summary: 'Set connection metadata (deprecated)',
    description:
      'Set custom metadata for the connection or connections. If updating multiple connections pass in an array of connection ids instead of a string. This endpoint is deprecated, use the /connections/metadata endpoint instead.',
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

export const patchConnectionMetadata = os
  .route({
    method: 'PATCH',
    path: '/connection/metadata',
    summary: 'Edit connection metadata (deprecated)',
    description:
      'Edit custom metadata for the connection or connections (only overrides specified properties, not the entire metadata). If updating multiple connections pass in an array of connection ids instead of a string. This endpoint is deprecated, use the /connections/metadata endpoint instead.',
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

export const postConnectionConnectionIdMetadata = os
  .route({
    method: 'POST',
    path: '/connection/{connectionId}/metadata',
    summary: 'Set connection metadata (deprecated)',
    description: 'Set custom metadata for the connection.',
    deprecated: true,
    successStatus: 201,
    successDescription: 'Successfully created an integrations',
  })
  .input(v.object({ connectionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchConnectionConnectionIdMetadata = os
  .route({
    method: 'PATCH',
    path: '/connection/{connectionId}/metadata',
    summary: 'Edit connection metadata (deprecated)',
    description:
      'Edit custom metadata for the connection (only overrides specified properties, not the entire metadata).',
    deprecated: true,
    successDescription: 'Successfully updated the metadata',
  })
  .input(v.object({ connectionId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
