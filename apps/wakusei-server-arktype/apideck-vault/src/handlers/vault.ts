import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AuthTypeSchema,
  ConnectionStateSchema,
  ConsumerMetadataSchema,
  ConsumerRequestCountsInDateRangeResponseSchema,
  ConsumerSchema,
  CreateConnectionResponseSchema,
  CreateConsumerResponseSchema,
  CreateSessionResponseSchema,
  DeleteConsumerResponseSchema,
  FormFieldOptionSchema,
  FormFieldSchema,
  GetConnectionResponseSchema,
  GetConnectionsResponseSchema,
  GetConsumerResponseSchema,
  GetConsumersResponseSchema,
  GetLogsResponseSchema,
  IntegrationStateSchema,
  LogsFilterSchema,
  OAuthGrantTypeSchema,
  SessionSchema,
  UpdateConnectionResponseSchema,
  UpdateConsumerResponseSchema,
  WebhookSubscriptionSchema,
} from '../components'

export const getVaultAuthorizeServiceIdApplicationId = os
  .route({
    method: 'GET',
    path: '/vault/authorize/{service_id}/{application_id}',
    tags: ['Connections'],
    summary: 'Authorize',
    description:
      "__In most cases the authorize link is provided in the ``/connections`` endpoint. Normally you don't need to manually generate these links.__\n\nUse this endpoint to authenticate a user with a connector. It will return a 301 redirect to the downstream connector endpoints.\n\nAuth links will have a state parameter included to verify the validity of the request. This is the url your users will use to activate OAuth supported integration providers.\n\nVault handles the complete Authorization Code Grant Type Flow for you and will redirect you to the dynamic redirect uri you have appended to the url in case this is missing the default redirect uri you have configured for your Unify application.\n",
  })
  .input(
    type({
      service_id: type('string'),
      application_id: type('string'),
      state: type('string'),
      redirect_uri: type('string'),
      'scope?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(' ')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultCallback = os
  .route({
    method: 'GET',
    path: '/vault/callback',
    tags: ['Connections'],
    summary: 'Callback',
    description:
      'This endpoint gets called after the triggering the authorize flow.\n\nCallback links need a state and code parameter to verify the validity of the request.\n',
  })
  .input(type({ state: type('string'), code: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultConnections = os
  .route({
    method: 'GET',
    path: '/vault/connections',
    tags: ['Connections'],
    summary: 'Get all connections',
    description:
      'This endpoint includes all the configured integrations and contains the required assets\nto build an integrations page where your users can install integrations.\nOAuth2 supported integrations will contain authorize and revoke links to handle the authentication flows.\n',
    successDescription: 'Connections',
  })
  .input(
    type({
      'api?': type('string'),
      'configured?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GetConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultConnectionsUnifiedApiServiceId = os
  .route({
    method: 'GET',
    path: '/vault/connections/{unified_api}/{service_id}',
    tags: ['Connections'],
    summary: 'Get connection',
    description: 'Get a connection',
    successDescription: 'Connection',
  })
  .input(type({ service_id: type('string'), unified_api: type('string') }))
  .output(GetConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVaultConnectionsUnifiedApiServiceId = os
  .route({
    method: 'POST',
    path: '/vault/connections/{unified_api}/{service_id}',
    tags: ['Connections'],
    summary: 'Create connection',
    description: 'Create an authorized connection\n',
    successDescription: 'Connection created',
  })
  .input(
    type({
      service_id: type('string'),
      unified_api: type('string'),
      'auth_type?': AuthTypeSchema,
      'authorize_url?': type('string | null').describe(
        "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      ),
      'configurable_resources?': type('string[]'),
      'configuration?': type(
        type({
          'defaults?': type(
            type({
              'id?': 'string',
              'options?': type(FormFieldOptionSchema).array(),
              'target?': "'custom_fields' | 'resource'",
              'value?': type(
                type(type(type('string').or('number.integer')).or('number')).or('boolean'),
              ).or(type('string | number.integer | number').array()),
            }),
          ).array(),
          'resource?': 'string',
        }),
      ).array(),
      'created_at?': type('number'),
      'enabled?': type('boolean').describe(
        'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
      ),
      'form_fields?': type(FormFieldSchema)
        .array()
        .describe('The settings that are wanted to create a connection.'),
      'has_guide?': type('boolean').describe(
        'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
      ),
      'icon?': type('string').describe(
        'A visual icon of the connection, that will be shown in the Vault',
      ),
      'id?': type('string').describe('The unique identifier of the connection.'),
      'integration_state?': IntegrationStateSchema,
      'logo?': type('string').describe(
        'The logo of the connection, that will be shown in the Vault',
      ),
      'metadata?': type(type({ '+': 'delete' }))
        .or('null')
        .describe('Attach your own consumer specific metadata'),
      'name?': type('string').describe('The name of the connection'),
      'oauth_grant_type?': OAuthGrantTypeSchema,
      'resource_schema_support?': type('string[]'),
      'resource_settings_support?': type('string[]'),
      'revoke_url?': type('string | null').describe(
        "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      ),
      'settings?': type(type({ '+': 'delete' }))
        .or('null')
        .describe(
          'Connection settings. Values will persist to `form_fields` with corresponding id',
        ),
      'settings_required_for_authorization?': type('string[]').describe(
        'List of settings that are required to be configured on integration before authorization can occur',
      ),
      'state?': ConnectionStateSchema,
      'status?': type("'live' | 'upcoming' | 'requested'").describe('Status of the connection.'),
      'subscriptions?': type(WebhookSubscriptionSchema).array(),
      'tag_line?': type('string'),
      'updated_at?': type('number | null'),
      'validation_support?': type('boolean'),
      'website?': type('string').describe('The website URL of the connection'),
    }),
  )
  .output(CreateConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVaultConnectionsUnifiedApiServiceId = os
  .route({
    method: 'DELETE',
    path: '/vault/connections/{unified_api}/{service_id}',
    tags: ['Connections'],
    summary: 'Deletes a connection',
    description: 'Deletes a connection',
    successStatus: 204,
    successDescription: 'Resource deleted',
  })
  .input(type({ service_id: type('string'), unified_api: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVaultConnectionsUnifiedApiServiceId = os
  .route({
    method: 'PATCH',
    path: '/vault/connections/{unified_api}/{service_id}',
    tags: ['Connections'],
    summary: 'Update connection',
    description: 'Update a connection',
    successDescription: 'Connection updated',
  })
  .input(
    type({
      service_id: type('string'),
      unified_api: type('string'),
      'auth_type?': AuthTypeSchema,
      'authorize_url?': type('string | null').describe(
        "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      ),
      'configurable_resources?': type('string[]'),
      'configuration?': type(
        type({
          'defaults?': type(
            type({
              'id?': 'string',
              'options?': type(FormFieldOptionSchema).array(),
              'target?': "'custom_fields' | 'resource'",
              'value?': type(
                type(type(type('string').or('number.integer')).or('number')).or('boolean'),
              ).or(type('string | number.integer | number').array()),
            }),
          ).array(),
          'resource?': 'string',
        }),
      ).array(),
      'created_at?': type('number'),
      'enabled?': type('boolean').describe(
        'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
      ),
      'form_fields?': type(FormFieldSchema)
        .array()
        .describe('The settings that are wanted to create a connection.'),
      'has_guide?': type('boolean').describe(
        'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
      ),
      'icon?': type('string').describe(
        'A visual icon of the connection, that will be shown in the Vault',
      ),
      'id?': type('string').describe('The unique identifier of the connection.'),
      'integration_state?': IntegrationStateSchema,
      'logo?': type('string').describe(
        'The logo of the connection, that will be shown in the Vault',
      ),
      'metadata?': type(type({ '+': 'delete' }))
        .or('null')
        .describe('Attach your own consumer specific metadata'),
      'name?': type('string').describe('The name of the connection'),
      'oauth_grant_type?': OAuthGrantTypeSchema,
      'resource_schema_support?': type('string[]'),
      'resource_settings_support?': type('string[]'),
      'revoke_url?': type('string | null').describe(
        "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      ),
      'settings?': type(type({ '+': 'delete' }))
        .or('null')
        .describe(
          'Connection settings. Values will persist to `form_fields` with corresponding id',
        ),
      'settings_required_for_authorization?': type('string[]').describe(
        'List of settings that are required to be configured on integration before authorization can occur',
      ),
      'state?': ConnectionStateSchema,
      'status?': type("'live' | 'upcoming' | 'requested'").describe('Status of the connection.'),
      'subscriptions?': type(WebhookSubscriptionSchema).array(),
      'tag_line?': type('string'),
      'updated_at?': type('number | null'),
      'validation_support?': type('boolean'),
      'website?': type('string').describe('The website URL of the connection'),
    }),
  )
  .output(UpdateConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVaultConnectionsUnifiedApiServiceIdImport = os
  .route({
    method: 'POST',
    path: '/vault/connections/{unified_api}/{service_id}/import',
    tags: ['Connections'],
    summary: 'Import connection',
    description: 'Import an authorized connection.\n',
    successDescription: 'Connection created',
  })
  .input(
    type({
      service_id: type('string'),
      unified_api: type('string'),
      'credentials?': type({
        'access_token?': type('string').describe('Access token'),
        'expires_in?': type('number.integer | null').describe(
          'The number of seconds until the token expires. If omitted the token will be queued for refresh.',
        ),
        'issued_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The datetime at which the token was issued. If omitted the token will be queued for refresh.',
          ),
        refresh_token: type('string').describe(
          'The refresh token can be used to obtain a new access token.',
        ),
        '+': 'reject',
      }),
      'metadata?': type(type({ '+': 'delete' }))
        .or('null')
        .describe('Attach your own consumer specific metadata'),
      'settings?': type(type({}))
        .or('null')
        .describe(
          'Connection settings. Values will persist to `form_fields` with corresponding id',
        ),
    }),
  )
  .output(CreateConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVaultConnectionsUnifiedApiServiceIdToken = os
  .route({
    method: 'POST',
    path: '/vault/connections/{unified_api}/{service_id}/token',
    tags: ['Connections'],
    summary: 'Get Access Token',
    description:
      'Get an access token for a connection and store it in Vault. Currently only supported for connections with the client_credentials OAuth grant type.\n\nNote that the access token will not be returned in the response. A 200 response code indicates a valid access token was stored on the connection.\n',
    successDescription: 'Connection',
  })
  .input(type({ service_id: type('string'), unified_api: type('string') }))
  .output(GetConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultConnectionsUnifiedApiServiceIdResourceConfig = os
  .route({
    method: 'GET',
    path: '/vault/connections/{unified_api}/{service_id}/{resource}/config',
    tags: ['Connections'],
    summary: 'Get resource settings',
    description:
      'This endpoint returns custom settings and their defaults required by connection for a given resource.\n',
    successDescription: 'Connection',
  })
  .input(
    type({ unified_api: type('string'), service_id: type('string'), resource: type('string') }),
  )
  .output(GetConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVaultConnectionsUnifiedApiServiceIdResourceConfig = os
  .route({
    method: 'PATCH',
    path: '/vault/connections/{unified_api}/{service_id}/{resource}/config',
    tags: ['Connections'],
    summary: 'Update settings',
    description: "Update default values for a connection's resource settings",
    successDescription: 'Connection updated',
  })
  .input(
    type({
      service_id: type('string'),
      unified_api: type('string'),
      resource: type('string'),
      'auth_type?': AuthTypeSchema,
      'authorize_url?': type('string | null').describe(
        "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      ),
      'configurable_resources?': type('string[]'),
      'configuration?': type(
        type({
          'defaults?': type(
            type({
              'id?': 'string',
              'options?': type(FormFieldOptionSchema).array(),
              'target?': "'custom_fields' | 'resource'",
              'value?': type(
                type(type(type('string').or('number.integer')).or('number')).or('boolean'),
              ).or(type('string | number.integer | number').array()),
            }),
          ).array(),
          'resource?': 'string',
        }),
      ).array(),
      'created_at?': type('number'),
      'enabled?': type('boolean').describe(
        'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
      ),
      'form_fields?': type(FormFieldSchema)
        .array()
        .describe('The settings that are wanted to create a connection.'),
      'has_guide?': type('boolean').describe(
        'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
      ),
      'icon?': type('string').describe(
        'A visual icon of the connection, that will be shown in the Vault',
      ),
      'id?': type('string').describe('The unique identifier of the connection.'),
      'integration_state?': IntegrationStateSchema,
      'logo?': type('string').describe(
        'The logo of the connection, that will be shown in the Vault',
      ),
      'metadata?': type(type({ '+': 'delete' }))
        .or('null')
        .describe('Attach your own consumer specific metadata'),
      'name?': type('string').describe('The name of the connection'),
      'oauth_grant_type?': OAuthGrantTypeSchema,
      'resource_schema_support?': type('string[]'),
      'resource_settings_support?': type('string[]'),
      'revoke_url?': type('string | null').describe(
        "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
      ),
      'settings?': type(type({ '+': 'delete' }))
        .or('null')
        .describe(
          'Connection settings. Values will persist to `form_fields` with corresponding id',
        ),
      'settings_required_for_authorization?': type('string[]').describe(
        'List of settings that are required to be configured on integration before authorization can occur',
      ),
      'state?': ConnectionStateSchema,
      'status?': type("'live' | 'upcoming' | 'requested'").describe('Status of the connection.'),
      'subscriptions?': type(WebhookSubscriptionSchema).array(),
      'tag_line?': type('string'),
      'updated_at?': type('number | null'),
      'validation_support?': type('boolean'),
      'website?': type('string').describe('The website URL of the connection'),
    }),
  )
  .output(UpdateConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultConsumers = os
  .route({
    method: 'GET',
    path: '/vault/consumers',
    tags: ['Consumers'],
    summary: 'Get all consumers',
    description:
      'This endpoint includes all application consumers, along with an aggregated count of requests made.\n',
    successDescription: 'Consumers',
  })
  .input(
    type({
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    }),
  )
  .output(GetConsumersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVaultConsumers = os
  .route({
    method: 'POST',
    path: '/vault/consumers',
    tags: ['Consumers'],
    summary: 'Create consumer',
    description: 'Create a consumer',
    successDescription: 'Consumer created',
  })
  .input(ConsumerSchema)
  .output(CreateConsumerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultConsumersConsumerId = os
  .route({
    method: 'GET',
    path: '/vault/consumers/{consumer_id}',
    tags: ['Consumers'],
    summary: 'Get consumer',
    description:
      'Consumer detail including their aggregated counts with the connections they have authorized.\n',
    successDescription: 'Consumer',
  })
  .input(type({ consumer_id: type('string') }))
  .output(GetConsumerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVaultConsumersConsumerId = os
  .route({
    method: 'DELETE',
    path: '/vault/consumers/{consumer_id}',
    tags: ['Consumers'],
    summary: 'Delete consumer',
    description: 'Delete consumer and all their connections, including credentials.',
    successDescription: 'Consumer deleted',
  })
  .input(type({ consumer_id: type('string') }))
  .output(DeleteConsumerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVaultConsumersConsumerId = os
  .route({
    method: 'PATCH',
    path: '/vault/consumers/{consumer_id}',
    tags: ['Consumers'],
    summary: 'Update consumer',
    description: 'Update consumer metadata such as name and email.',
    successDescription: 'Consumer updated',
  })
  .input(type({ consumer_id: type('string'), 'metadata?': ConsumerMetadataSchema }))
  .output(UpdateConsumerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultConsumersConsumerIdStats = os
  .route({
    method: 'GET',
    path: '/vault/consumers/{consumer_id}/stats',
    tags: ['Consumers'],
    summary: 'Consumer request counts',
    description: 'Get consumer request counts within a given datetime range.\n',
    successDescription: 'Consumers Request Counts within Date Range',
  })
  .input(
    type({
      consumer_id: type('string'),
      start_datetime: type('string'),
      end_datetime: type('string'),
    }),
  )
  .output(ConsumerRequestCountsInDateRangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultLogs = os
  .route({
    method: 'GET',
    path: '/vault/logs',
    tags: ['Logs'],
    summary: 'Get all consumer request logs',
    description: 'This endpoint includes all consumer request logs.\n',
    successDescription: 'Logs',
  })
  .input(
    type({
      'filter?': LogsFilterSchema,
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    }),
  )
  .output(GetLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultRevokeServiceIdApplicationId = os
  .route({
    method: 'GET',
    path: '/vault/revoke/{service_id}/{application_id}',
    tags: ['Connections'],
    summary: 'Revoke connection',
    description:
      "__In most cases the authorize link is provided in the ``/connections`` endpoint. Normally you don't need to manually generate these links.__\n\nUse this endpoint to revoke an existing OAuth connector.\n\nAuth links will have a state parameter included to verify the validity of the request. This is the url your users will use to activate OAuth supported integration providers.\n\nVault handles the complete revoke flow for you and will redirect you to the dynamic redirect uri you have appended to the url in case this is missing the default redirect uri you have configured for your Unify application.\n",
  })
  .input(
    type({
      service_id: type('string'),
      application_id: type('string'),
      state: type('string'),
      redirect_uri: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVaultSessions = os
  .route({
    method: 'POST',
    path: '/vault/sessions',
    tags: ['Sessions'],
    summary: 'Create Session',
    description:
      'Making a POST request to this endpoint will initiate a Hosted Vault session. Redirect the consumer to the returned\nURL to allow temporary access to manage their integrations and settings.\n\nNote: This is a short lived token that will expire after 1 hour (TTL: 3600).\n',
    successDescription: 'Session created',
  })
  .input(SessionSchema)
  .output(CreateSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
