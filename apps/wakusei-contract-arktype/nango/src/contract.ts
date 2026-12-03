import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ApiKeyCredentialsSchema,
  BasicApiCredentialsSchema,
  CatalogFunctionDetailSchema,
  CatalogFunctionSchema,
  CatalogProviderSchema,
  ConnectSessionInputSchema,
  ConnectSessionReconnectInputSchema,
  ConnectSessionSchema,
  ConnectionEndUserSchema,
  ConnectionErrorSchema,
  ConnectionFullSchema,
  EndUserSchema,
  FunctionCompileRequestSchema,
  FunctionCompileResponseSchema,
  FunctionDeploymentRequestSchema,
  FunctionDeploymentResponseSchema,
  FunctionDeploymentResultResponseSchema,
  FunctionDryrunCreateResponseSchema,
  FunctionDryrunRequestSchema,
  FunctionDryrunResponseSchema,
  IntegrationCredentialsInputSchema,
  IntegrationFullSchema,
  IntegrationNangoManagedCredentialsInputSchema,
  IntegrationSchema,
  ListedNangoFunctionSchema,
  OAuth1CredentialsSchema,
  OAuth2ClientCredentialsSchema,
  OAuth2CredentialsSchema,
  ProviderSchema,
  ProviderTemplateFunctionSchema,
  TagsSchema,
  TbaCredentialsSchema,
  UnauthCredentialsWithTypeSchema,
} from './components'

export const contract = {
  getCatalogProviders: oc
    .route({
      method: 'GET',
      path: '/catalog/providers',
      summary: 'Search the catalog providers',
      description:
        'Returns the APIs Nango supports, with what an agent needs to pick one and set it up. Requires an environment API key.',
      successDescription: 'Successfully returned the matching providers',
    })
    .input(
      type({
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
        data: type(CatalogProviderSchema).array(),
        pagination: type({
          total: 'number.integer',
          page: 'number.integer',
          limit: 'number.integer',
        }),
      }),
    ),
  getCatalogProvidersProvider: oc
    .route({
      method: 'GET',
      path: '/catalog/providers/{provider}',
      summary: 'Get a catalog provider',
      description:
        'Returns one provider from the catalog by its slug. Requires an environment API key.',
      successDescription: 'Successfully returned the provider',
    })
    .input(type({ provider: type('string') }))
    .output(type({ data: CatalogProviderSchema })),
  getCatalogProvidersProviderFunctions: oc
    .route({
      method: 'GET',
      path: '/catalog/providers/{provider}/functions',
      summary: "List a catalog provider's functions",
      description:
        'Returns the prebuilt functions Nango offers for a provider. Requires an environment API key.',
      successDescription: "Successfully returned the provider's functions, sorted by name",
    })
    .input(
      type({
        provider: type('string'),
        'type?': type("'sync' | 'tool'"),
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
        data: type(CatalogFunctionSchema).array(),
        pagination: type({
          total: 'number.integer',
          page: 'number.integer',
          limit: 'number.integer',
        }),
      }),
    ),
  getCatalogProvidersProviderFunctionsName: oc
    .route({
      method: 'GET',
      path: '/catalog/providers/{provider}/functions/{name}',
      summary: 'Get a catalog function',
      description:
        'Returns one prebuilt function with its input and output schemas. Requires an environment API key.',
      successDescription: 'Successfully returned the function',
    })
    .input(
      type({ provider: type('string'), name: type('string'), 'type?': type("'sync' | 'tool'") }),
    )
    .output(type({ data: CatalogFunctionDetailSchema })),
  getProviders: oc
    .route({
      method: 'GET',
      path: '/providers',
      summary: 'List all providers',
      description: 'Returns a list of all available providers',
      successDescription: 'Successfully returned a list of available providers',
    })
    .output(type({ data: type(ProviderSchema).array() })),
  getProvidersProvider: oc
    .route({
      method: 'GET',
      path: '/providers/{provider}',
      summary: 'Get a provider',
      description: 'Returns a specific provider',
      successDescription: 'Successfully returned a specific provider',
    })
    .input(type({ provider: type('string') }))
    .output(type({ data: ProviderSchema })),
  getProvidersProviderTemplates: oc
    .route({
      method: 'GET',
      path: '/providers/{provider}/templates',
      summary: 'List provider templates',
      description:
        'Returns the template functions available in the catalog for a provider. Requires a valid API key (no specific scope).',
      successDescription: "Successfully returned the provider's template functions",
    })
    .input(type({ provider: type('string') }))
    .output(type({ data: type(ProviderTemplateFunctionSchema).array() })),
  getIntegrations: oc
    .route({
      method: 'GET',
      path: '/integrations',
      summary: 'List integrations',
      description: 'Returns a list of integrations',
      successDescription: 'Successfully returned an integration',
    })
    .output(type({ data: type(IntegrationSchema).array() })),
  postIntegrations: oc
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
    .output(type({ data: IntegrationSchema })),
  postIntegrationsQuickstart: oc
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
    .output(type({ data: IntegrationSchema })),
  getIntegrationsUniqueKey: oc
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
    .output(type({ data: IntegrationFullSchema })),
  deleteIntegrationsUniqueKey: oc
    .route({
      method: 'DELETE',
      path: '/integrations/{uniqueKey}',
      summary: 'Delete an integration',
      description: 'Deletes a specific integration.',
      successDescription: 'Successfully deleted an integration',
    })
    .input(type({ uniqueKey: type('string') }))
    .output(type({ success: 'boolean' })),
  patchIntegrationsUniqueKey: oc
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
    .output(type({ data: IntegrationSchema })),
  getIntegrationsUniqueKeyFunctions: oc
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
    ),
  getIntegrationsUniqueKeyFunctionsName: oc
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
    .output(type({ data: ListedNangoFunctionSchema })),
  deleteIntegrationsUniqueKeyFunctionsName: oc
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
    .output(type({ data: type({ success: 'boolean' }) })),
  getIntegrationsUniqueKeyFunctionsNameCode: oc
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
    ),
  getConnection: oc
    .route({
      method: 'GET',
      path: '/connection',
      summary: 'List connections (deprecated)',
      description:
        'Returns a list of connections without credentials. This endpoint is deprecated, use the /connections endpoint instead.',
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
    ),
  postConnection: oc
    .route({
      method: 'POST',
      path: '/connection',
      summary: 'Add a connection (deprecated)',
      description:
        'Adds a connection for which you already have credentials. This endpoint is deprecated, use the /connections endpoint instead.',
      successDescription: 'Successfully created an integrations',
    })
    .input(
      type({
        'connection_id?': type('string').describe(
          'The connection ID used to create the connection.',
        ),
        provider_config_key: type('string').describe(
          'The integration ID that you created on Nango.',
        ),
        'access_token?': type('string').describe('(OAuth 2, required) Existing access token.'),
        'refresh_token?': type('string').describe(
          '(OAuth 2, optional) Pass the refresh token if you have it.',
        ),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('(OAuth 2, optional) Safer and preferred.'),
        'expires_in?': type('number.integer').describe('(OAuth 2, optional) In seconds.'),
        'no_expiration?': type('boolean').describe(
          "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
        ),
        'oauth_client_id_override?': type('string').describe(
          "(OAuth2, optional) Override the integration's OAuth client id",
        ),
        'oauth_client_secret_override?': type('string').describe(
          "(OAuth2, optional) Override the integration's OAuth client secret",
        ),
        'oauth_token?': type('string').describe(
          '(OAuth 1, required) The client token to be attached to the connection.',
        ),
        'oauth_token_secret?': type('string').describe(
          '(OAuth 1, required) The client token secret to be attached to the connection.',
        ),
        'metadata?': type({}).describe(
          '(OAuth, required for some APIs) Metadata to be attached to the connection.',
        ),
        'connection_config?': type({}).describe(
          '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
        ),
        'username?': type('string').describe(
          '(Basic, required) username to be attached to the connection.',
        ),
        'password?': type('string').describe(
          '(Basic, required) password to be attached to the connection.',
        ),
        'api_key?': type('string').describe(
          '(API Key, required) API key to be attached to the connection.',
        ),
      }),
    ),
  getConnectionConnectionId: oc
    .route({
      method: 'GET',
      path: '/connection/{connectionId}',
      summary: 'Get a connection (deprecated)',
      description:
        'Returns a specific connection with credentials. This endpoint is deprecated, use the /connections/{connectionId} endpoint instead.',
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
      }),
    )
    .output(ConnectionFullSchema),
  deleteConnectionConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/connection/{connectionId}',
      summary: 'Delete a connection (deprecated)',
      description:
        'Deletes a specific connection. This endpoint is deprecated, use the /connections/{connectionId} endpoint instead.',
      successDescription: 'Successfully deleted an connection',
    })
    .input(type({ connectionId: type('string'), provider_config_key: type('string') }))
    .output(type({ 'success?': 'boolean' })),
  postConnectionMetadata: oc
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
    ),
  patchConnectionMetadata: oc
    .route({
      method: 'PATCH',
      path: '/connection/metadata',
      summary: 'Edit connection metadata (deprecated)',
      description:
        'Edit custom metadata for the connection or connections (only overrides specified properties, not the entire metadata). If updating multiple connections pass in an array of connection ids instead of a string. This endpoint is deprecated, use the /connections/metadata endpoint instead.',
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
    ),
  postConnectionConnectionIdMetadata: oc
    .route({
      method: 'POST',
      path: '/connection/{connectionId}/metadata',
      summary: 'Set connection metadata (deprecated)',
      description: 'Set custom metadata for the connection.',
      deprecated: true,
      successStatus: 201,
      successDescription: 'Successfully created an integrations',
    })
    .input(type({ connectionId: type('string') })),
  patchConnectionConnectionIdMetadata: oc
    .route({
      method: 'PATCH',
      path: '/connection/{connectionId}/metadata',
      summary: 'Edit connection metadata (deprecated)',
      description:
        'Edit custom metadata for the connection (only overrides specified properties, not the entire metadata).',
      deprecated: true,
      successDescription: 'Successfully updated the metadata',
    })
    .input(type({ connectionId: type('string') }))
    .output(type({})),
  getConnections: oc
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
    ),
  postConnections: oc
    .route({
      method: 'POST',
      path: '/connections',
      summary: 'Upsert a connection',
      description: 'Upserts a connection for which you already have credentials.',
      successDescription: 'Successfully created an integrations',
    })
    .input(
      type({
        provider_config_key: type('string').describe(
          'The integration ID that you created on Nango.',
        ),
        'metadata?': type({}).describe(
          '(OAuth, required for some APIs) Metadata to be attached to the connection.',
        ),
        'connection_id?': type('string').describe(
          'The connection ID used to create the connection.',
        ),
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
    .output(ConnectionFullSchema),
  getConnectionsConnectionId: oc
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
    .output(ConnectionFullSchema),
  deleteConnectionsConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/connections/{connectionId}',
      summary: 'Delete a connection',
      description: 'Deletes a specific connection',
      successDescription: 'Successfully deleted an connection',
    })
    .input(type({ connectionId: type('string'), provider_config_key: type('string') }))
    .output(type({ 'success?': 'boolean' })),
  patchConnectionsConnectionId: oc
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
    .output(type({ 'success?': 'boolean' })),
  postConnectionsMetadata: oc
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
    ),
  patchConnectionsMetadata: oc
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
    ),
  getScriptsConfig: oc
    .route({
      method: 'GET',
      path: '/scripts/config',
      summary: 'Get scripts configuration',
      description: 'Return the configuration for all integration functions.',
      successDescription: 'Successfully returned integration functions config',
    })
    .input(type({ 'format?': type("'nango' | 'openai'") }))
    .output(
      type({
        'providerConfigKey?': 'string',
        'syncs?': type(
          type({
            'id?': 'number',
            'name?': 'string',
            'enabled?': 'boolean',
            'type?': 'string',
            'json_schema?': type({}),
            'runs?': 'string',
            'track_deletes?': 'boolean',
            'auto_start?': 'boolean',
            'last_deployed?': 'string',
            'is_public?': 'boolean',
            'pre_built?': 'boolean',
            'version?': 'string',
            'attributes?': type({}),
            'input?': type({}),
            'returns?': 'string[]',
            'description?': 'string',
            'scopes?': 'string[]',
            'endpoints?': type(type({})).array(),
            'webhookSubscriptions?': 'string[]',
            'models?': type(type({ name: 'string', 'fields?': 'unknown[]' })).array(),
          }),
        ).array(),
        'actions?': type(
          type({
            'id?': 'number',
            'name?': 'string',
            'type?': 'string',
            'last_deployed?': 'string',
            'is_public?': 'boolean',
            'pre_built?': 'boolean',
            'version?': 'string',
            'attributes?': type({}),
            'input?': type({}),
            'returns?': type({}),
            'description?': 'string',
            'scopes?': 'string[]',
            'endpoints?': type(type({})).array(),
            'models?': type(type({ name: 'string', 'fields?': 'unknown[]' })).array(),
          }),
        )
          .array()
          .describe('Deprecated action definitions. Use tools for new on-demand functions.'),
        'on-events?': 'string[]',
        'provider?': 'string',
      }),
    ),
  postFunctionsCompile: oc
    .route({
      method: 'POST',
      path: '/functions/compile',
      summary: 'Compile a function',
      description: 'Compiles TypeScript function source code and returns the bundled JavaScript.',
      successDescription: 'Successfully compiled the function.',
    })
    .input(FunctionCompileRequestSchema)
    .output(FunctionCompileResponseSchema),
  postFunctionsDryruns: oc
    .route({
      method: 'POST',
      path: '/functions/dryruns',
      summary: 'Dry run a function',
      description:
        'Starts an asynchronous dry run for TypeScript function source code against a connection without deploying it.',
      successStatus: 202,
      successDescription: 'Successfully started the dry run.',
    })
    .input(FunctionDryrunRequestSchema)
    .output(FunctionDryrunCreateResponseSchema),
  getFunctionsDryrunsId: oc
    .route({
      method: 'GET',
      path: '/functions/dryruns/{id}',
      summary: 'Get dry run results',
      description: 'Returns the status and result of an asynchronous function dry run.',
      successDescription: 'Successfully retrieved the dry run.',
    })
    .input(type({ id: type('string.uuid') }))
    .output(FunctionDryrunResponseSchema),
  postFunctionsDeployments: oc
    .route({
      method: 'POST',
      path: '/functions/deployments',
      summary: 'Create a function deployment',
      description:
        'Deploys a function to an existing integration. Use `type: function` to deploy submitted TypeScript\nsource code, or `type: template` to deploy a template from the provider catalog. Requires an API key with the\n`environment:deploy` scope.\n',
      successStatus: 202,
      successDescription:
        'Deployment record. `status` may be any of `waiting`, `running`, `success`, or `failed`. If it is not\n`success`, poll `GET /functions/deployments/{id}` for the final status and details.\n',
    })
    .input(FunctionDeploymentRequestSchema)
    .output(FunctionDeploymentResponseSchema),
  getFunctionsDeploymentsId: oc
    .route({
      method: 'GET',
      path: '/functions/deployments/{id}',
      summary: 'Get a function deployment',
      description: 'Returns the status and result of an asynchronous function deployment.',
      successDescription: 'Successfully retrieved the deployment.',
    })
    .input(type({ id: type('string.uuid') }))
    .output(FunctionDeploymentResultResponseSchema),
  getRecords: oc
    .route({
      method: 'GET',
      path: '/records',
      summary: 'Get synced records',
      description: 'Returns data synced with Nango Sync',
      successDescription: 'Successfully returned records',
    })
    .input(
      type({
        model: type('string'),
        'cursor?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': type("'added' | 'updated' | 'deleted'"),
        'modified_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'delta?': type('string'),
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        ),
        'variant?': type('string'),
      }),
    )
    .output(
      type({
        'records?': type(
          type({
            'your-properties?': type('string').describe('The data Nango synced in for you'),
            '_nango_metadata?': type({
              'deleted_at?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('The timestamp at which Nango detected the record as deleted'),
              'last_action?': type("'ADDED' | 'UPDATED' | 'DELETED'").describe(
                'The last action seen on this record',
              ),
              'first_seen_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The timestamp at which Nango first saw this record'),
              'last_modified_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The timestamp at which Nango last detected a change to this record'),
              'cursor?': type('string').describe(
                'The current cursor of the record. Use this to fetch records updated after this record',
              ),
              'pruned_at?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('The timestamp at which the record payload was pruned (emptied)'),
            }),
          }),
        ).array(),
        'next_cursor?': type('string').describe('The base64-encoded cursor for pagination'),
      }),
    ),
  patchRecordsPrune: oc
    .route({
      method: 'PATCH',
      path: '/records/prune',
      summary: 'Prune records',
      description:
        'Prunes synced records for a given connection and model using cursor-based pagination.\n\n**What is pruning:**\nPruning empties the record payload while preserving the record metadata.\n\n**Cursor behavior:**\nRecords are pruned up to and including the specified cursor.',
      successDescription: 'Successfully pruned records',
    })
    .input(
      type({
        model: type('string').describe('The data model to prune records from'),
        'variant?': type('string').describe('The variant of the model'),
        until_cursor: type('string').describe(
          'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 10000').describe(
          'The maximum number of records to prune in this request. Defaults to 1000.',
        ),
      }),
    )
    .output(
      type({
        count: type('number.integer').describe('The number of records pruned in this request'),
        has_more: type('boolean').describe(
          'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
        ),
      }),
    ),
  postSyncTrigger: oc
    .route({
      method: 'POST',
      path: '/sync/trigger',
      summary: 'Trigger a sync',
      description:
        'Triggers an additional, one-off execution of specified sync(s) (for a given connection or all applicable connections if no connection is specified).',
      successDescription: 'Successfully triggered the sync',
    })
    .input(
      type({
        provider_config_key: type('string').describe(
          'The ID of the integration that you established within Nango.',
        ),
        'connection_id?': type('string').describe(
          'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
        ),
        syncs: type(
          type(type('string').describe('Sync name'))
            .array()
            .describe(
              'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            ),
        ).or(
          type(
            type({
              name: type('string').describe('The name of the sync'),
              'variant?': type('string').describe('The variant name'),
            }),
          )
            .array()
            .describe(
              'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
            ),
        ),
        'opts?': type({
          'reset?': type('boolean').describe(
            'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
          ),
          'emptyCache?': type('boolean').describe(
            'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
          ),
        }).describe('Options for triggering the sync.'),
      }),
    )
    .output(type({ success: 'boolean' })),
  postSyncStart: oc
    .route({
      method: 'POST',
      path: '/sync/start',
      summary: 'Start a sync',
      description:
        'Starts the schedule of specified sync(s) for a given connection or all applicable connections if no connection is specified. Upon starting the schedule, the sync will execute immediately and then continue to run at the specified frequency. If the schedule was already started, this will have no effect.',
      successDescription: 'Successfully started the sync',
    })
    .input(
      type({
        provider_config_key: type('string').describe(
          'The ID of the integration that you established within Nango.',
        ),
        'connection_id?': type('string').describe(
          'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
        ),
        syncs: type(
          type(type('string').describe('Sync name'))
            .array()
            .describe(
              'A list of sync names that you wish to start. If empty, all syncs are triggered',
            ),
        ).or(
          type(
            type({
              name: type('string').describe('The name of the sync'),
              'variant?': type('string').describe('The variant name'),
            }),
          )
            .array()
            .describe(
              'A list of sync object (with a name and variant properties) that you wish to start.',
            ),
        ),
      }),
    )
    .output(type({ success: 'boolean' })),
  postSyncPause: oc
    .route({
      method: 'POST',
      path: '/sync/pause',
      summary: 'Pause a sync',
      description:
        'Pauses the schedule of specified sync(s) for a given connection or all applicable connections if no connection is specified.',
      successDescription: 'Successfully paused the sync',
    })
    .input(
      type({
        provider_config_key: type('string').describe(
          'The ID of the integration that you established within Nango.',
        ),
        'connection_id?': type('string').describe(
          'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
        ),
        syncs: type(
          type(type('string').describe('Sync name'))
            .array()
            .describe(
              'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            ),
        ).or(
          type(
            type({
              name: type('string').describe('The name of the sync'),
              'variant?': type('string').describe('The variant name'),
            }),
          )
            .array()
            .describe(
              'A list of sync object (with a name and variant properties) that you wish to start.',
            ),
        ),
      }),
    )
    .output(type({ success: 'boolean' })),
  getSyncStatus: oc
    .route({
      method: 'GET',
      path: '/sync/status',
      summary: 'Get sync status',
      description:
        'Get the status of specified sync(s) (for a given connection or all applicable connections if no connection is specified)',
      successDescription: 'Successfully returned a list of syncs and their status',
    })
    .input(
      type({
        provider_config_key: type('string'),
        syncs: type('string'),
        'connection_id?': type('string'),
      }),
    )
    .output(
      type({
        'syncs?': type(
          type({
            'id?': type('string').describe('The unique identifier for the sync.'),
            'connection_id?': type('string').describe('The ID of the connection'),
            'name?': type('string').describe('The name of the sync.'),
            'variant?': type('string').describe('The variant of the sync.'),
            'status?': type("'RUNNING' | 'PAUSED' | 'STOPPED' | 'SUCCESS' | 'ERROR'").describe(
              'The current status of the sync.',
            ),
            'type?': type("'INCREMENTAL' | 'INITIAL'").describe(
              'The most recent sync type completed',
            ),
            'finishedAt?': type('string').describe(
              'ISO string of the most recently completed sync',
            ),
            'nextScheduledSyncAt?': type('string').describe(
              'ISO string of the next scheduled sync time',
            ),
            'frequency?': type('string').describe('The execution frequency of the sync'),
            'latestResult?': type({}).describe(
              'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
            ),
            'recordCount?': type({}).describe(
              'Total count of records for each model synced by the sync',
            ),
            'checkpoint?': type(type({}))
              .or('null')
              .describe(
                'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
              ),
          }),
        ).array(),
      }),
    ),
  postSyncNameVariantVariant: oc
    .route({
      method: 'POST',
      path: '/sync/{name}/variant/{variant}',
      summary: 'Create sync variant',
      description: 'Creates a new sync variant for a specific connection',
      successDescription: 'Successfully created the sync variant',
    })
    .input(
      type({
        name: type('string'),
        variant: type('string'),
        provider_config_key: type('string').describe(
          'The integration ID used when creating the connection',
        ),
        connection_id: type('string').describe(
          'The ID of the connection to create the sync variant for',
        ),
      }),
    )
    .output(
      type({
        id: type('string').describe('The unique identifier for the created sync variant'),
        name: type('string').describe('The name of the sync'),
        variant: type('string').describe('The name of the variant'),
      }),
    ),
  deleteSyncNameVariantVariant: oc
    .route({
      method: 'DELETE',
      path: '/sync/{name}/variant/{variant}',
      summary: 'Delete sync variant',
      description: 'Deletes a sync variant for a specific connection',
      successDescription: 'Successfully deleted the sync variant',
    })
    .input(
      type({
        name: type('string'),
        variant: type('string'),
        provider_config_key: type('string').describe(
          'The integration ID used when creating the connection',
        ),
        connection_id: type('string').describe(
          'The ID of the connection the sync variant belongs to',
        ),
      }),
    )
    .output(
      type({ success: type('boolean').describe('Indicates if the deletion was successful') }),
    ),
  getActionActionId: oc
    .route({
      method: 'GET',
      path: '/action/{actionId}',
      summary: 'Get action result (deprecated)',
      description:
        'Retrieves the result of an asynchronous action. See [Asynchronous action documentation](/guides/platform/functions/action-functions#trigger-asynchronously) for more details.',
      deprecated: true,
      successDescription: 'The action has completed successfully (output cannot exceed 2MB)',
    })
    .input(type({ actionId: type('string') }))
    .output(
      type({
        'your-properties?': type('string').describe('The data returned by the action'),
      }).describe('The data returned by the action'),
    ),
  putSyncUpdateConnectionFrequency: oc
    .route({
      method: 'PUT',
      path: '/sync/update-connection-frequency',
      summary: 'Update sync frequency',
      description:
        "Override a sync's default frequency for a specific connection, or revert to the default frequency.",
      successDescription: 'Successfully updated the frequency',
    })
    .input(
      type({
        provider_config_key: type('string').describe(
          'The ID of the integration you established within Nango',
        ),
        connection_id: type('string').describe('The ID of the connection'),
        sync_name: type('string').describe('The name of the sync you want to update'),
        'sync_variant?': type('string').describe('The variant of the sync you want to update'),
        frequency: type('string | null').describe(
          "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
        ),
      }),
    )
    .output(type({ 'frequency?': type('string').describe('The updated frequency value') })),
  postConnectionsConnectionIdToolsNameCalls: oc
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
    .output(type('unknown')),
  postActionTrigger: oc
    .route({
      method: 'POST',
      path: '/action/trigger',
      summary: 'Trigger an action (deprecated)',
      description:
        'Legacy action execution. Use POST /connections/{connectionId}/tools/{name}/calls for new synchronous callers. Existing async callers can continue using this endpoint.',
      deprecated: true,
      successDescription: 'The result of the action.',
    })
    .input(
      type({
        action_name: type('string').describe('The name of the action to trigger.'),
        'input?': type({}).describe("The necessary input for your action's 'exec' function."),
      }),
    )
    .output(
      type(
        type({ 'your-properties?': type({}).describe('The data returned by the action') }).describe(
          'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
        ),
      ).or(
        type({
          statusUrl: type('string').describe('URL to poll for the action result'),
          id: type('string').describe('Unique identifier for the asynchronous action'),
        }).describe(
          'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
        ),
      ),
    ),
  getEnvironments: oc
    .route({
      method: 'GET',
      path: '/environments',
      summary: 'List environments',
      description:
        'List environments in the authenticated account. Optionally filter by an exact environment name.',
      successDescription: 'Successfully listed environments',
    })
    .input(
      type({
        'name?': type('string')
          .and(/^[a-z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(
      type({
        data: type(
          type({
            id: type('number.integer').describe('Numeric environment ID.'),
            uuid: type('string.uuid').describe(
              'Environment UUID. Use this in account-level API calls for this environment.',
            ),
            name: type('string').describe('The environment name.'),
            is_production: type('boolean').describe('Whether the environment is production.'),
          }),
        ).array(),
      }),
    ),
  postEnvironments: oc
    .route({
      method: 'POST',
      path: '/environments',
      summary: 'Create an environment',
      description: 'Create a new environment',
      successDescription: 'Successfully created an environment',
    })
    .input(
      type({
        name: type('string')
          .and(/^[a-z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
          ),
        'is_production?': type('boolean').describe(
          'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
        ),
        'callback_url?': type('string.url').describe(
          'Custom OAuth callback URL for this environment.',
        ),
        'hmac_key?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(
            'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
          ),
        'hmac_enabled?': type('boolean').describe(
          'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
        ),
        'slack_notifications?': type('boolean').describe(
          'Whether Slack notifications are enabled for this environment.',
        ),
        'otlp_endpoint?': type('string').describe(
          'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
        ),
        'otlp_headers?': type(
          type(
            type({
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              value: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
                ),
              '+': 'reject',
            }),
          ).array(),
        )
          .and(type('unknown[] <= 100'))
          .describe(
            'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
          ),
        'webhooks?': type({
          'primary_url?': type('string').describe(
            'First webhook destination. Use an empty string for no destination.',
          ),
          'secondary_url?': type('string').describe(
            'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
          ),
          'on_sync_completion_always?': type('boolean').describe(
            'Send sync completion webhooks even when no records were added, updated, or deleted.',
          ),
          'on_auth_creation?': type('boolean').describe(
            'Send webhooks when connections are created.',
          ),
          'on_auth_refresh_error?': type('boolean').describe(
            'Send webhooks when refreshing connection credentials fails.',
          ),
          'on_sync_error?': type('boolean').describe('Send webhooks when sync functions fail.'),
          'on_async_action_completion?': type('boolean').describe(
            'Send webhooks when deprecated asynchronous action functions complete.',
          ),
          'on_connection_deletion?': type('boolean').describe(
            'Send webhooks when connections are deleted.',
          ),
          'signing_key?': type('string.uuid').describe(
            'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
          ),
          '+': 'reject',
        }).describe(
          'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
        ),
        '+': 'reject',
      }),
    )
    .output(
      type({
        data: type({
          id: 'number.integer',
          uuid: 'string.uuid',
          name: 'string',
          is_production: 'boolean',
          callback_url: 'string.url',
          slack_notifications: 'boolean',
          otlp_endpoint: 'string | null',
          otlp_headers: type(type({ name: 'string', value: 'string' })).array(),
          webhooks: type({
            primary_url: 'string | null',
            secondary_url: 'string | null',
            on_sync_completion_always: 'boolean',
            on_auth_creation: 'boolean',
            on_auth_refresh_error: 'boolean',
            on_sync_error: 'boolean',
            on_async_action_completion: 'boolean',
            on_connection_deletion: 'boolean',
            signing_key: 'string.uuid',
          }),
        }),
      }),
    ),
  getEnvironmentsEnvironmentUuid: oc
    .route({
      method: 'GET',
      path: '/environments/{environmentUuid}',
      summary: 'Get an environment',
      description: "Retrieve an environment's configuration.",
      successDescription: 'Successfully retrieved an environment',
    })
    .input(
      type({
        environmentUuid: type('string.uuid'),
        'with_secrets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        data: type({
          id: 'number.integer',
          uuid: 'string.uuid',
          name: 'string',
          is_production: 'boolean',
          callback_url: 'string.url',
          slack_notifications: 'boolean',
          otlp_endpoint: 'string | null',
          'otlp_headers?': type(type({ name: 'string', value: 'string' }))
            .array()
            .describe('Only included when with_secrets=true.'),
          webhooks: type({
            primary_url: 'string | null',
            secondary_url: 'string | null',
            on_sync_completion_always: 'boolean',
            on_auth_creation: 'boolean',
            on_auth_refresh_error: 'boolean',
            on_sync_error: 'boolean',
            on_async_action_completion: 'boolean',
            on_connection_deletion: 'boolean',
            'signing_key?': type('string').describe(
              'Current webhook signing key. Only included when with_secrets=true.',
            ),
          }),
        }),
      }),
    ),
  deleteEnvironmentsEnvironmentUuid: oc
    .route({
      method: 'DELETE',
      path: '/environments/{environmentUuid}',
      summary: 'Delete an environment',
      description: 'Delete an environment',
      successStatus: 204,
      successDescription: 'Successfully deleted the environment',
    })
    .input(type({ environmentUuid: type('string.uuid') })),
  patchEnvironmentsEnvironmentUuid: oc
    .route({
      method: 'PATCH',
      path: '/environments/{environmentUuid}',
      summary: 'Update an environment',
      description: 'Update an environment',
      successDescription: 'Successfully updated the environment.',
    })
    .input(
      type({
        environmentUuid: type('string.uuid'),
        'name?': type('string')
          .and(/^[a-z0-9_-]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
          ),
        'is_production?': type('boolean').describe(
          'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
        ),
        'callback_url?': type('string.url').describe(
          'Custom OAuth callback URL for this environment.',
        ),
        'slack_notifications?': type('boolean').describe(
          'Whether Slack notifications are enabled for this environment.',
        ),
        'otlp_endpoint?': type('string').describe(
          'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
        ),
        'otlp_headers?': type(
          type(
            type({
              name: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                ),
              value: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
                ),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 100'))
          .describe(
            'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
          ),
        'webhooks?': type({
          'primary_url?': type('string | null').describe(
            'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
          ),
          'secondary_url?': type('string | null').describe(
            'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
          ),
          'on_sync_completion_always?': type('boolean').describe(
            'Send sync completion webhooks even when no records were added, updated, or deleted.',
          ),
          'on_auth_creation?': type('boolean').describe(
            'Send webhooks when connections are created.',
          ),
          'on_auth_refresh_error?': type('boolean').describe(
            'Send webhooks when refreshing connection credentials fails.',
          ),
          'on_sync_error?': type('boolean').describe('Send webhooks when sync functions fail.'),
          'on_async_action_completion?': type('boolean').describe(
            'Send webhooks when asynchronous action functions complete.',
          ),
          'on_connection_deletion?': type('boolean').describe(
            'Send webhooks when connections are deleted.',
          ),
          '+': 'reject',
        }).describe('Partial webhook settings. Omitted fields retain their existing values.'),
      }),
    )
    .output(type({ success: 'true' })),
  getEnvironmentsEnvironmentUuidApiKeys: oc
    .route({
      method: 'GET',
      path: '/environments/{environmentUuid}/api-keys',
      summary: 'List environment API keys',
      description: 'Returns a list of Environment API keys in an environment.',
      successDescription: 'Successfully listed Environment API keys',
    })
    .input(
      type({
        environmentUuid: type('string.uuid'),
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    )
    .output(
      type({
        data: type(
          type({
            id: type('number.integer').describe('Numeric API-key ID.'),
            uuid: type('string.uuid').describe('API-key UUID.'),
            display_name: 'string',
            scopes: 'string[]',
            last_used_at: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            created_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          }),
        ).array(),
      }),
    ),
  postEnvironmentsEnvironmentUuidApiKeys: oc
    .route({
      method: 'POST',
      path: '/environments/{environmentUuid}/api-keys',
      summary: 'Create an environment API key',
      description: 'Create a new environment API key',
      successDescription: 'Successfully created an Environment API key',
    })
    .input(
      type({
        environmentUuid: type('string.uuid'),
        display_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Display name for the key. Must be unique within the environment.'),
        'scopes?': type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
          ),
      }),
    )
    .output(
      type({
        data: type({
          id: type('number.integer').describe('Numeric key ID.'),
          uuid: type('string.uuid').describe('API key UUID. Use this to delete the key later.'),
          display_name: 'string',
          scopes: type('string[]').describe(
            'Scopes granted to the key. `environment:*` when no scopes were specified.',
          ),
          secret: type('string').describe(
            'The API key secret. Store it now; it is not returned again.',
          ),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      }),
    ),
  getEnvironmentsEnvironmentUuidApiKeysKeyUuid: oc
    .route({
      method: 'GET',
      path: '/environments/{environmentUuid}/api-keys/{keyUuid}',
      summary: 'Get an environment API key',
      description: 'Retrieve an Environment API key, including its secret.',
      successDescription: 'Successfully retrieved the Environment API key',
    })
    .input(type({ environmentUuid: type('string.uuid'), keyUuid: type('string.uuid') }))
    .output(
      type({
        data: type({
          id: 'number.integer',
          uuid: 'string.uuid',
          display_name: 'string',
          scopes: 'string[]',
          secret: type('string').describe('The Environment API-key secret.'),
          last_used_at: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      }),
    ),
  deleteEnvironmentsEnvironmentUuidApiKeysKeyUuid: oc
    .route({
      method: 'DELETE',
      path: '/environments/{environmentUuid}/api-keys/{keyUuid}',
      summary: 'Delete an environment API key',
      description: 'Delete an environment API key',
      successDescription: 'Successfully deleted the Environment API key',
    })
    .input(type({ environmentUuid: type('string.uuid'), keyUuid: type('string.uuid') }))
    .output(type({ success: 'boolean' })),
  patchEnvironmentsEnvironmentUuidApiKeysKeyUuid: oc
    .route({
      method: 'PATCH',
      path: '/environments/{environmentUuid}/api-keys/{keyUuid}',
      summary: 'Update an environment API key',
      description:
        'Change the display name and/or scopes of an Environment API key. Requires an Account API key with the `account:environments:api_keys:update` scope.',
      successDescription: 'Successfully updated the Environment API key',
    })
    .input(
      type({
        environmentUuid: type('string.uuid'),
        keyUuid: type('string.uuid'),
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('New display name for the key. Must be unique within the environment.'),
        'scopes?': type('string[]')
          .and(type('unknown[] >= 1'))
          .describe(
            "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
          ),
      }),
    )
    .output(
      type({
        data: type({
          id: 'number.integer',
          uuid: 'string.uuid',
          display_name: 'string',
          scopes: 'string[]',
          last_used_at: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      }),
    ),
  getEnvironmentVariables: oc
    .route({
      method: 'GET',
      path: '/environment-variables',
      summary: 'Get environment variables',
      description: 'Retrieve the environment variables as added in the Nango dashboard',
      successDescription: 'Retrieve the environment variables as added in the Nango dashboard',
    })
    .output(
      type(
        type({
          'name?': type('string').describe('The name of the environment variable'),
          'value?': type('string').describe('The value of the environment variable'),
        }),
      ).array(),
    ),
  postEnvironmentWebhookSigningKeyRotate: oc
    .route({
      method: 'POST',
      path: '/environment/webhook-signing-key/rotate',
      summary: 'Rotate the webhook signing key',
      description:
        'Replace the key Nango signs its webhooks with. The previous key stops being used within 5 minutes,\nso verify against both during that window.\n',
      successDescription: 'The new webhook signing key',
    })
    .input(
      type({
        'webhook_signing_key?': type('string.uuid')
          .and(
            /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
          )
          .describe(
            'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
          ),
        '+': 'reject',
      }),
    )
    .output(
      type({
        data: type({ webhook_signing_key: type('string').describe('The new webhook signing key') }),
      }),
    ),
  getProxyAnyPath: oc
    .route({
      method: 'GET',
      path: '/proxy/{anyPath}',
      summary: 'Proxy GET request',
      description: 'Make a GET request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(type({ anyPath: type('string'), $ANY_QUERY_PARAMS: type('string') })),
  postProxyAnyPath: oc
    .route({
      method: 'POST',
      path: '/proxy/{anyPath}',
      summary: 'Proxy POST request',
      description: 'Make a POST request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(type({ anyPath: type('string'), '$ANY_BODY_PARAMS?': type('string') })),
  putProxyAnyPath: oc
    .route({
      method: 'PUT',
      path: '/proxy/{anyPath}',
      summary: 'Proxy PUT request',
      description: 'Make a PUT request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(type({ anyPath: type('string'), '$ANY_BODY_PARAMS?': type('string') })),
  deleteProxyAnyPath: oc
    .route({
      method: 'DELETE',
      path: '/proxy/{anyPath}',
      summary: 'Proxy DELETE request',
      description: 'Make a DELETE request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(type({ anyPath: type('string'), $ANY_QUERY_PARAMS: type('string') })),
  patchProxyAnyPath: oc
    .route({
      method: 'PATCH',
      path: '/proxy/{anyPath}',
      summary: 'Proxy PATCH request',
      description: 'Make a PATCH request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(type({ anyPath: type('string'), '$ANY_BODY_PARAMS?': type('string') })),
  postConnectSessions: oc
    .route({
      method: 'POST',
      path: '/connect/sessions',
      summary: 'Create connect session',
      description: 'Create a new connect session',
      successStatus: 201,
      successDescription: 'Successfully created a connect session',
    })
    .input(ConnectSessionInputSchema)
    .output(type({ data: ConnectSessionSchema })),
  postConnectSessionsReconnect: oc
    .route({
      method: 'POST',
      path: '/connect/sessions/reconnect',
      summary: 'Reconnect with connect session',
      description:
        "Create a new connect session to reconnect to a specific integration. The token is used like a standard connect session.\nOnly connections created with a connect session are compatible with this endpoint.\nUse this method when a user needs to input new credentials or to manually refresh token.\nThe connection keeps its connection ID. When the user authorizes, the connection's tags are replaced by the ones built from `tags` and `end_user`. If that leaves no tags, for example when neither is passed or `tags` is `{}`, the connection keeps its existing tags.\n",
      successStatus: 201,
      successDescription: 'Successfully created a connect session',
    })
    .input(ConnectSessionReconnectInputSchema)
    .output(type({ data: ConnectSessionSchema })),
  getConnectSession: oc
    .route({
      method: 'GET',
      path: '/connect/session',
      summary: 'Get connect session',
      description: 'Retrieve a connect session',
      successDescription: 'Successfully retrieved a connect session',
    })
    .output(type({ data: ConnectSessionSchema })),
  deleteConnectSession: oc.route({
    method: 'DELETE',
    path: '/connect/session',
    summary: 'Delete connect session',
    description: 'Delete a connect session',
    successStatus: 204,
    successDescription: 'Successfully deleted a connect session',
  }),
}
