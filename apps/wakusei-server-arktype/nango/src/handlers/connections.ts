import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'connectionId?': type('string'),
      'search?': type('string'),
      'endUserId?': type('string'),
      'endUserOrganizationId?': type('string'),
      'tags?': TagsSchema,
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      connections: type(
        type({
          id: type('number.integer').describe('The internal Nango ID used for the connection.'),
          connection_id: type('string').describe(
            'The connection ID used to create the connection.',
          ),
          provider: type('string').describe('The Nango API Configuration.'),
          provider_config_key: type('string').describe(
            'The integration ID used to create the connection (aka Unique Key, Provider Config Key).',
          ),
          created: type('string').describe('Connection creation date.'),
          metadata: type(type({}))
            .or('null')
            .describe('Custom metadata attached to the connection'),
          tags: TagsSchema,
          errors: type(ConnectionErrorSchema)
            .array()
            .describe(
              'List of connection errors. Ex:\n- Connection credentials are invalid (type=auth)\n- Last sync for the connection has failed (type=sync)\n',
            ),
          'end_user?': type(ConnectionEndUserSchema).or('null'),
        }),
      ).array(),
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
    type({
      provider_config_key: type('string').describe('The integration ID that you created on Nango.'),
      'metadata?': type({}).describe(
        '(OAuth, required for some APIs) Metadata to be attached to the connection.',
      ),
      'connection_id?': type('string').describe('The connection ID used to create the connection.'),
      'connection_config?': type({}).describe(
        '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
      ),
      credentials: type(
        type(
          type(
            type(
              type(
                type(type(OAuth1CredentialsSchema).or(OAuth2CredentialsSchema)).or(
                  BasicApiCredentialsSchema,
                ),
              ).or(ApiKeyCredentialsSchema),
            ).or(OAuth2ClientCredentialsSchema),
          ).or(UnauthCredentialsWithTypeSchema),
        ).or(TbaCredentialsSchema),
      )
        .or(type({ type: "'APP'", app_id: 'string', installation_id: 'string', '+': 'reject' }))
        .describe('The credentials to be attached to the connection.'),
      'tags?': TagsSchema,
      'end_user?': EndUserSchema.describe('Deprecated, use tags instead'),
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
    type({
      connectionId: type('string'),
      provider_config_key: type('string'),
      'force_refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'refresh_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'refresh_github_app_jwt_token?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
  .input(type({ connectionId: type('string'), provider_config_key: type('string') }))
  .output(type({ 'success?': 'boolean' }))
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
    type({
      connectionId: type('string'),
      provider_config_key: type('string'),
      'tags?': TagsSchema,
      'webhook_url_override?': type('string').describe(
        "Override the environment's webhook URLs for this connection. When set, this connection's webhooks are sent only to this URL. Pass an empty string to clear the override.\n",
      ),
      'end_user?': EndUserSchema.describe('Deprecated, use tags instead'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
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
    type({
      connection_id: type(
        type('string').describe('The connection ID used to set the metadata on.'),
      ).or(
        type('string[]').describe(
          'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      provider_config_key: type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      metadata: type({}),
    }),
  )
  .output(
    type({
      'connection_id?': type(
        type('string').describe(
          'The connection ID used to set the metadata on. Returns an array of connection ids if an array is passed in.',
        ),
      ).or(
        type('string[]').describe(
          'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      'provider_config_key?': type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      'metadata?': type({}),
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
    type({
      connection_id: type(
        type('string').describe(
          'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
        ),
      ).or(
        type('string[]').describe(
          'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      provider_config_key: type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      metadata: type({}),
    }),
  )
  .output(
    type({
      'connection_id?': type(
        type('string').describe(
          'The connection ID used to update the metadata on. Returns an array of connection ids if an array is passed in.',
        ),
      ).or(
        type('string[]').describe(
          'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
        ),
      ),
      'provider_config_key?': type('string').describe(
        'The integration ID used to create the connection (aka Unique Key).',
      ),
      'metadata?': type({}),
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
    type({
      connectionId: type('string'),
      name: type('string'),
      'input?': type('unknown').describe(
        "Input matching the tool's schema. Omit for tools that take no input.",
      ),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
