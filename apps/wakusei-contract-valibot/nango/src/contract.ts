import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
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
        data: v.array(CatalogProviderSchema),
        pagination: v.object({
          total: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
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
    .input(v.object({ provider: v.string() }))
    .output(v.object({ data: CatalogProviderSchema })),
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
      v.object({
        provider: v.string(),
        type: v.optional(v.picklist(['sync', 'tool'])),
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
        data: v.array(CatalogFunctionSchema),
        pagination: v.object({
          total: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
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
      v.object({
        provider: v.string(),
        name: v.string(),
        type: v.optional(v.picklist(['sync', 'tool'])),
      }),
    )
    .output(v.object({ data: CatalogFunctionDetailSchema })),
  getProviders: oc
    .route({
      method: 'GET',
      path: '/providers',
      summary: 'List all providers',
      description: 'Returns a list of all available providers',
      successDescription: 'Successfully returned a list of available providers',
    })
    .output(v.object({ data: v.array(ProviderSchema) })),
  getProvidersProvider: oc
    .route({
      method: 'GET',
      path: '/providers/{provider}',
      summary: 'Get a provider',
      description: 'Returns a specific provider',
      successDescription: 'Successfully returned a specific provider',
    })
    .input(v.object({ provider: v.string() }))
    .output(v.object({ data: ProviderSchema })),
  getProvidersProviderTemplates: oc
    .route({
      method: 'GET',
      path: '/providers/{provider}/templates',
      summary: 'List provider templates',
      description:
        'Returns the template functions available in the catalog for a provider. Requires a valid API key (no specific scope).',
      successDescription: "Successfully returned the provider's template functions",
    })
    .input(v.object({ provider: v.string() }))
    .output(v.object({ data: v.array(ProviderTemplateFunctionSchema) })),
  getIntegrations: oc
    .route({
      method: 'GET',
      path: '/integrations',
      summary: 'List integrations',
      description: 'Returns a list of integrations',
      successDescription: 'Successfully returned an integration',
    })
    .output(v.object({ data: v.array(IntegrationSchema) })),
  postIntegrations: oc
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
        display_name: v.optional(
          v.pipe(v.string(), v.description('The integration display name.')),
        ),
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
    .output(v.object({ data: IntegrationSchema })),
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
      v.object({
        unique_key: v.pipe(
          v.string(),
          v.description(
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
          ),
        ),
        provider: v.pipe(v.string(), v.description('The provider unique name.')),
        display_name: v.optional(
          v.pipe(v.string(), v.description('The integration display name.')),
        ),
        forward_webhooks: v.optional(
          v.pipe(v.boolean(), v.description('Whether to forward webhooks for this integration.')),
        ),
      }),
    )
    .output(v.object({ data: IntegrationSchema })),
  getIntegrationsUniqueKey: oc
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
    .output(v.object({ data: IntegrationFullSchema })),
  deleteIntegrationsUniqueKey: oc
    .route({
      method: 'DELETE',
      path: '/integrations/{uniqueKey}',
      summary: 'Delete an integration',
      description: 'Deletes a specific integration.',
      successDescription: 'Successfully deleted an integration',
    })
    .input(v.object({ uniqueKey: v.string() }))
    .output(v.object({ success: v.boolean() })),
  patchIntegrationsUniqueKey: oc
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
        display_name: v.optional(
          v.pipe(v.string(), v.description('The integration display name.')),
        ),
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
    .output(v.object({ data: IntegrationSchema })),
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
      v.object({
        uniqueKey: v.string(),
        name: v.string(),
        type: v.optional(v.picklist(['sync', 'on-event', 'tool'])),
      }),
    )
    .output(v.object({ data: ListedNangoFunctionSchema })),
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
      v.object({
        uniqueKey: v.string(),
        name: v.string(),
        type: v.picklist(['action', 'sync', 'tool', 'function']),
      }),
    )
    .output(v.object({ data: v.object({ success: v.boolean() }) })),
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
              v.pipe(
                v.union([ConnectionEndUserSchema, v.null()]),
                v.metadata({ deprecated: true }),
              ),
            ),
          }),
        ),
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
    .input(v.object({ connectionId: v.string(), provider_config_key: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() }))),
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
    .input(v.object({ connectionId: v.string() })),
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
    .input(v.object({ connectionId: v.string() }))
    .output(v.object({})),
  getConnections: oc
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
              v.pipe(
                v.union([ConnectionEndUserSchema, v.null()]),
                v.metadata({ deprecated: true }),
              ),
            ),
          }),
        ),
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
    .output(ConnectionFullSchema),
  deleteConnectionsConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/connections/{connectionId}',
      summary: 'Delete a connection',
      description: 'Deletes a specific connection',
      successDescription: 'Successfully deleted an connection',
    })
    .input(v.object({ connectionId: v.string(), provider_config_key: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() }))),
  patchConnectionsConnectionId: oc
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
    .output(v.partial(v.object({ success: v.boolean() }))),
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
    ),
  getScriptsConfig: oc
    .route({
      method: 'GET',
      path: '/scripts/config',
      summary: 'Get scripts configuration',
      description: 'Return the configuration for all integration functions.',
      successDescription: 'Successfully returned integration functions config',
    })
    .input(v.object({ format: v.optional(v.picklist(['nango', 'openai'])) }))
    .output(
      v.partial(
        v.object({
          providerConfigKey: v.string(),
          syncs: v.array(
            v.partial(
              v.object({
                id: v.number(),
                name: v.pipe(v.string(), v.metadata({ examples: ['github-issues'] })),
                enabled: v.boolean(),
                type: v.pipe(v.string(), v.metadata({ examples: ['sync'] })),
                json_schema: v.object({}),
                runs: v.pipe(v.string(), v.metadata({ examples: ['every 30 minutes'] })),
                track_deletes: v.boolean(),
                auto_start: v.boolean(),
                last_deployed: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2024-02-01T09:09:03.502Z'] }),
                ),
                is_public: v.boolean(),
                pre_built: v.boolean(),
                version: v.pipe(v.string(), v.metadata({ examples: ['0.0.3'] })),
                attributes: v.object({}),
                input: v.object({}),
                returns: v.array(v.pipe(v.string(), v.metadata({ examples: ['GithubIssue'] }))),
                description: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                    ],
                  }),
                ),
                scopes: v.array(v.pipe(v.string(), v.metadata({ examples: ['public_repo'] }))),
                endpoints: v.array(v.object({})),
                webhookSubscriptions: v.array(v.string()),
                models: v.array(
                  v.object({ name: v.string(), fields: v.optional(v.array(v.any())) }),
                ),
              }),
            ),
          ),
          actions: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.number(),
                  name: v.pipe(v.string(), v.metadata({ examples: ['github-issues'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['action'] })),
                  last_deployed: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2024-02-28T20:16:38.052Z'] }),
                  ),
                  is_public: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  pre_built: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  version: v.pipe(v.string(), v.metadata({ examples: ['4'] })),
                  attributes: v.object({}),
                  input: v.object({}),
                  returns: v.object({}),
                  description: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: [
                        "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                      ],
                    }),
                  ),
                  scopes: v.array(v.pipe(v.string(), v.metadata({ examples: ['public_repo'] }))),
                  endpoints: v.array(v.object({})),
                  models: v.array(
                    v.object({ name: v.string(), fields: v.optional(v.array(v.any())) }),
                  ),
                }),
              ),
            ),
            v.description('Deprecated action definitions. Use tools for new on-demand functions.'),
          ),
          'on-events': v.array(v.string()),
          provider: v.pipe(v.string(), v.metadata({ examples: ['github'] })),
        }),
      ),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        model: v.string(),
        cursor: v.optional(v.string()),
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
        filter: v.optional(v.picklist(['added', 'updated', 'deleted'])),
        modified_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        delta: v.optional(v.string()),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(100),
          ),
        ),
        variant: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          records: v.array(
            v.partial(
              v.object({
                'your-properties': v.pipe(
                  v.string(),
                  v.description('The data Nango synced in for you'),
                  v.metadata({
                    examples: ['Your synced data, in the schema you (or Nango) defined in script'],
                  }),
                ),
                _nango_metadata: v.partial(
                  v.object({
                    deleted_at: v.pipe(
                      v.union([
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.null(),
                      ]),
                      v.description('The timestamp at which Nango detected the record as deleted'),
                    ),
                    last_action: v.pipe(
                      v.picklist(['ADDED', 'UPDATED', 'DELETED']),
                      v.description('The last action seen on this record'),
                    ),
                    first_seen_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('The timestamp at which Nango first saw this record'),
                      v.metadata({ examples: ['2023-09-18T15:20:35.941305+00:00'] }),
                    ),
                    last_modified_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The timestamp at which Nango last detected a change to this record',
                      ),
                      v.metadata({ examples: ['2023-09-18T15:20:35.941305+00:00'] }),
                    ),
                    cursor: v.pipe(
                      v.string(),
                      v.description(
                        'The current cursor of the record. Use this to fetch records updated after this record',
                      ),
                      v.metadata({
                        examples: [
                          'MjAyNC0wMy0wNFQwNjo1OTo1MS40NzE0NDEtMDU6MDB8fDE1Y2NjODA1LTY0ZDUtNDk0MC1hN2UwLTQ1ZmM3MDQ5OTdhMQ==',
                        ],
                      }),
                    ),
                    pruned_at: v.pipe(
                      v.union([
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.null(),
                      ]),
                      v.description(
                        'The timestamp at which the record payload was pruned (emptied)',
                      ),
                    ),
                  }),
                ),
              }),
            ),
          ),
          next_cursor: v.pipe(
            v.string(),
            v.description('The base64-encoded cursor for pagination'),
            v.metadata({
              examples: [
                'MjAyMy0xMS0xN1QxMTo0NzoxNC40NDcrMDI6MDB8fDAzZTA1NzIxLWNiZmQtNGYxNS1iYTNhLWFlNjM2Y2MwNmEw==',
              ],
            }),
          ),
        }),
      ),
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
      v.object({
        model: v.pipe(v.string(), v.description('The data model to prune records from')),
        variant: v.optional(v.pipe(v.string(), v.description('The variant of the model'))),
        until_cursor: v.pipe(
          v.string(),
          v.description(
            'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
            v.description(
              'The maximum number of records to prune in this request. Defaults to 1000.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of records pruned in this request'),
          v.metadata({ examples: [150] }),
        ),
        has_more: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
          ),
          v.metadata({ examples: [true] }),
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
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration that you established within Nango.'),
        ),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
            ),
          ),
        ),
        syncs: v.union([
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Sync name'),
                v.metadata({ examples: ['github-issues'] }),
              ),
            ),
            v.description(
              'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            ),
          ),
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the sync')),
                  variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
                }),
                v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
              ),
            ),
            v.description(
              'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
            ),
          ),
        ]),
        opts: v.optional(
          v.pipe(
            v.partial(
              v.object({
                reset: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
                  ),
                ),
                emptyCache: v.pipe(
                  v.boolean(),
                  v.description(
                    'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
                  ),
                ),
              }),
            ),
            v.description('Options for triggering the sync.'),
          ),
        ),
      }),
    )
    .output(v.object({ success: v.boolean() })),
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
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration that you established within Nango.'),
        ),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
            ),
          ),
        ),
        syncs: v.union([
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Sync name'),
                v.metadata({ examples: ['github-issues'] }),
              ),
            ),
            v.description(
              'A list of sync names that you wish to start. If empty, all syncs are triggered',
            ),
          ),
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the sync')),
                  variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
                }),
                v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
              ),
            ),
            v.description(
              'A list of sync object (with a name and variant properties) that you wish to start.',
            ),
          ),
        ]),
      }),
    )
    .output(v.object({ success: v.boolean() })),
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
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration that you established within Nango.'),
        ),
        connection_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
            ),
          ),
        ),
        syncs: v.union([
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Sync name'),
                v.metadata({ examples: ['github-issues'] }),
              ),
            ),
            v.description(
              'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            ),
          ),
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  name: v.pipe(v.string(), v.description('The name of the sync')),
                  variant: v.optional(v.pipe(v.string(), v.description('The variant name'))),
                }),
                v.metadata({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
              ),
            ),
            v.description(
              'A list of sync object (with a name and variant properties) that you wish to start.',
            ),
          ),
        ]),
      }),
    )
    .output(v.object({ success: v.boolean() })),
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
      v.object({
        provider_config_key: v.string(),
        syncs: v.string(),
        connection_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          syncs: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('The unique identifier for the sync.')),
                connection_id: v.pipe(v.string(), v.description('The ID of the connection')),
                name: v.pipe(v.string(), v.description('The name of the sync.')),
                variant: v.pipe(v.string(), v.description('The variant of the sync.')),
                status: v.pipe(
                  v.picklist(['RUNNING', 'PAUSED', 'STOPPED', 'SUCCESS', 'ERROR']),
                  v.description('The current status of the sync.'),
                ),
                type: v.pipe(
                  v.picklist(['INCREMENTAL', 'INITIAL']),
                  v.description('The most recent sync type completed'),
                  v.metadata({ deprecated: true }),
                ),
                finishedAt: v.pipe(
                  v.string(),
                  v.description('ISO string of the most recently completed sync'),
                ),
                nextScheduledSyncAt: v.pipe(
                  v.string(),
                  v.description('ISO string of the next scheduled sync time'),
                ),
                frequency: v.pipe(v.string(), v.description('The execution frequency of the sync')),
                latestResult: v.pipe(
                  v.object({}),
                  v.description(
                    'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
                  ),
                ),
                recordCount: v.pipe(
                  v.object({}),
                  v.description('Total count of records for each model synced by the sync'),
                ),
                checkpoint: v.pipe(
                  v.union([v.object({}), v.null()]),
                  v.description(
                    'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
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
      v.object({
        name: v.string(),
        variant: v.string(),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used when creating the connection'),
        ),
        connection_id: v.pipe(
          v.string(),
          v.description('The ID of the connection to create the sync variant for'),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('The unique identifier for the created sync variant')),
        name: v.pipe(v.string(), v.description('The name of the sync')),
        variant: v.pipe(v.string(), v.description('The name of the variant')),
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
      v.object({
        name: v.string(),
        variant: v.string(),
        provider_config_key: v.pipe(
          v.string(),
          v.description('The integration ID used when creating the connection'),
        ),
        connection_id: v.pipe(
          v.string(),
          v.description('The ID of the connection the sync variant belongs to'),
        ),
      }),
    )
    .output(
      v.object({
        success: v.pipe(v.boolean(), v.description('Indicates if the deletion was successful')),
      }),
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
    .input(v.object({ actionId: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            'your-properties': v.pipe(
              v.string(),
              v.description('The data returned by the action'),
              v.metadata({ examples: ['The data returned by the action'] }),
            ),
          }),
        ),
        v.description('The data returned by the action'),
      ),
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
      v.object({
        provider_config_key: v.pipe(
          v.string(),
          v.description('The ID of the integration you established within Nango'),
        ),
        connection_id: v.pipe(v.string(), v.description('The ID of the connection')),
        sync_name: v.pipe(v.string(), v.description('The name of the sync you want to update')),
        sync_variant: v.optional(
          v.pipe(v.string(), v.description('The variant of the sync you want to update')),
        ),
        frequency: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ frequency: v.pipe(v.string(), v.description('The updated frequency value')) }),
      ),
    ),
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
    .output(v.any()),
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
      v.object({
        action_name: v.pipe(v.string(), v.description('The name of the action to trigger.')),
        input: v.optional(
          v.pipe(
            v.object({}),
            v.description("The necessary input for your action's 'exec' function."),
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.pipe(
          v.partial(
            v.object({
              'your-properties': v.pipe(
                v.object({}),
                v.description('The data returned by the action'),
                v.metadata({ examples: ['The data returned by the action'] }),
              ),
            }),
          ),
          v.description(
            'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
          ),
        ),
        v.pipe(
          v.object({
            statusUrl: v.pipe(
              v.string(),
              v.description('URL to poll for the action result'),
              v.metadata({ examples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('Unique identifier for the asynchronous action'),
              v.metadata({ examples: ['35f461d4-e681-4957-ab14-c0ae1609431d'] }),
            ),
          }),
          v.description(
            'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
          ),
        ),
      ]),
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
      v.object({
        name: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.maxCodePoints(255))),
      }),
    )
    .output(
      v.object({
        data: v.array(
          v.object({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Numeric environment ID.'),
              v.metadata({ examples: [123] }),
            ),
            uuid: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description(
                'Environment UUID. Use this in account-level API calls for this environment.',
              ),
              v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The environment name.'),
              v.metadata({ examples: ['staging'] }),
            ),
            is_production: v.pipe(
              v.boolean(),
              v.description('Whether the environment is production.'),
            ),
          }),
        ),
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
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.maxCodePoints(255)),
          v.description(
            'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved name `prod` is always treated as production.',
          ),
          v.metadata({ examples: ['staging'] }),
        ),
        is_production: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to mark the environment as production. Defaults to false, except for the reserved name `prod`.',
            ),
          ),
        ),
        callback_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Custom OAuth callback URL for this environment.'),
          ),
        ),
        hmac_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description(
              'Legacy public-key authorization HMAC key. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        hmac_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether legacy public-key authorization HMAC verification is enabled. Use [Connect sessions](/guides/auth/setup#generate-session-token) instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        slack_notifications: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether Slack notifications are enabled for this environment.'),
          ),
        ),
        otlp_endpoint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
            ),
          ),
        ),
        otlp_headers: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000)),
                }),
              ),
              v.maxLength(100),
            ),
            v.description(
              'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Maximum 100 headers.',
            ),
          ),
        ),
        webhooks: v.optional(
          v.pipe(
            v.strictObject({
              primary_url: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'First webhook destination. Use an empty string for no destination.',
                  ),
                ),
              ),
              secondary_url: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination.',
                  ),
                ),
              ),
              on_sync_completion_always: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'Send sync completion webhooks even when no records were added, updated, or deleted.',
                ),
              ),
              on_auth_creation: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Send webhooks when connections are created.'),
              ),
              on_auth_refresh_error: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Send webhooks when refreshing connection credentials fails.'),
              ),
              on_sync_error: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Send webhooks when sync functions fail.'),
              ),
              on_async_action_completion: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'Send webhooks when deprecated asynchronous action functions complete.',
                ),
              ),
              on_connection_deletion: v.pipe(
                v.optional(v.boolean(), true),
                v.description('Send webhooks when connections are deleted.'),
              ),
              signing_key: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description(
                    'Key used to sign webhooks sent from this environment. Must be a UUID. Defaults to a randomly generated UUID.',
                  ),
                  v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
                ),
              ),
            }),
            v.description(
              'Initial webhook settings. Omitted URLs default to null; omitted subscription flags default to true.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        data: v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
          uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['staging'] })),
          is_production: v.boolean(),
          callback_url: v.pipe(v.string(), v.url()),
          slack_notifications: v.boolean(),
          otlp_endpoint: v.nullable(v.string()),
          otlp_headers: v.array(v.object({ name: v.string(), value: v.string() })),
          webhooks: v.object({
            primary_url: v.nullable(v.string()),
            secondary_url: v.nullable(v.string()),
            on_sync_completion_always: v.optional(v.boolean(), true),
            on_auth_creation: v.optional(v.boolean(), true),
            on_auth_refresh_error: v.optional(v.boolean(), true),
            on_sync_error: v.optional(v.boolean(), true),
            on_async_action_completion: v.optional(v.boolean(), true),
            on_connection_deletion: v.optional(v.boolean(), true),
            signing_key: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
            ),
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
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        with_secrets: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.object({
        data: v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [123] })),
          uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['staging'] })),
          is_production: v.boolean(),
          callback_url: v.pipe(v.string(), v.url()),
          slack_notifications: v.boolean(),
          otlp_endpoint: v.nullable(v.string()),
          otlp_headers: v.optional(
            v.pipe(
              v.array(v.object({ name: v.string(), value: v.string() })),
              v.description('Only included when with_secrets=true.'),
            ),
          ),
          webhooks: v.object({
            primary_url: v.nullable(v.string()),
            secondary_url: v.nullable(v.string()),
            on_sync_completion_always: v.boolean(),
            on_auth_creation: v.boolean(),
            on_auth_refresh_error: v.boolean(),
            on_sync_error: v.boolean(),
            on_async_action_completion: v.boolean(),
            on_connection_deletion: v.boolean(),
            signing_key: v.optional(
              v.pipe(
                v.string(),
                v.description('Current webhook signing key. Only included when with_secrets=true.'),
                v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
              ),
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
    .input(
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchEnvironmentsEnvironmentUuid: oc
    .route({
      method: 'PATCH',
      path: '/environments/{environmentUuid}',
      summary: 'Update an environment',
      description: 'Update an environment',
      successDescription: 'Successfully updated the environment.',
    })
    .input(
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9_-]+$/), v.maxCodePoints(255)),
            v.description(
              'Environment name. Lowercase letters, digits, hyphens, and underscores only. Max 255 characters. The reserved prod environment cannot be renamed.',
            ),
            v.metadata({ examples: ['staging'] }),
          ),
        ),
        is_production: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Change the production flag. Requires account:environments:set_production in addition to account:environments:update. The reserved prod environment cannot have its production flag changed.',
            ),
          ),
        ),
        callback_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Custom OAuth callback URL for this environment.'),
          ),
        ),
        slack_notifications: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether Slack notifications are enabled for this environment.'),
          ),
        ),
        otlp_endpoint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OpenTelemetry collector endpoint. Requires a plan with OpenTelemetry export. Pass an empty string to set an empty endpoint.',
            ),
          ),
        ),
        otlp_headers: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  value: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4000)),
                }),
              ),
              v.maxLength(100),
            ),
            v.description(
              'Headers sent with OpenTelemetry export requests. Requires a plan with OpenTelemetry export. Replaces the entire header set; pass an empty array to clear it. Omitted headers are preserved. Maximum 100 headers.',
            ),
          ),
        ),
        webhooks: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                primary_url: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'First webhook destination. Use an empty string for no destination. Pass null to clear the URL.',
                  ),
                ),
                secondary_url: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Second webhook destination. Webhooks are sent to both configured URLs. Use an empty string for no destination. Pass null to clear the URL.',
                  ),
                ),
                on_sync_completion_always: v.pipe(
                  v.boolean(),
                  v.description(
                    'Send sync completion webhooks even when no records were added, updated, or deleted.',
                  ),
                ),
                on_auth_creation: v.pipe(
                  v.boolean(),
                  v.description('Send webhooks when connections are created.'),
                ),
                on_auth_refresh_error: v.pipe(
                  v.boolean(),
                  v.description('Send webhooks when refreshing connection credentials fails.'),
                ),
                on_sync_error: v.pipe(
                  v.boolean(),
                  v.description('Send webhooks when sync functions fail.'),
                ),
                on_async_action_completion: v.pipe(
                  v.boolean(),
                  v.description('Send webhooks when asynchronous action functions complete.'),
                ),
                on_connection_deletion: v.pipe(
                  v.boolean(),
                  v.description('Send webhooks when connections are deleted.'),
                ),
              }),
            ),
            v.description('Partial webhook settings. Omitted fields retain their existing values.'),
          ),
        ),
      }),
    )
    .output(v.object({ success: v.pipe(v.literal(true), v.metadata({ examples: [true] })) })),
  getEnvironmentsEnvironmentUuidApiKeys: oc
    .route({
      method: 'GET',
      path: '/environments/{environmentUuid}/api-keys',
      summary: 'List environment API keys',
      description: 'Returns a list of Environment API keys in an environment.',
      successDescription: 'Successfully listed Environment API keys',
    })
    .input(
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        display_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      }),
    )
    .output(
      v.object({
        data: v.array(
          v.object({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Numeric API-key ID.'),
              v.metadata({ examples: [456] }),
            ),
            uuid: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('API-key UUID.'),
              v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
            ),
            display_name: v.pipe(v.string(), v.metadata({ examples: ['provisioned-ci'] })),
            scopes: v.array(v.string()),
            last_used_at: v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            created_at: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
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
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        display_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('Display name for the key. Must be unique within the environment.'),
          v.metadata({ examples: ['provisioned-ci'] }),
        ),
        scopes: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1)),
            v.description(
              'Environment scopes to grant the key, such as `environment:deploy` or `environment:*`. Defaults to `environment:*` (full access).',
            ),
            v.metadata({ examples: [['environment:deploy']] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        data: v.object({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Numeric key ID.'),
            v.metadata({ examples: [456] }),
          ),
          uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('API key UUID. Use this to delete the key later.'),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
          ),
          display_name: v.pipe(v.string(), v.metadata({ examples: ['provisioned-ci'] })),
          scopes: v.pipe(
            v.array(v.string()),
            v.description(
              'Scopes granted to the key. `environment:*` when no scopes were specified.',
            ),
            v.metadata({ examples: [['environment:deploy']] }),
          ),
          secret: v.pipe(
            v.string(),
            v.description('The API key secret. Store it now; it is not returned again.'),
          ),
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
    .input(
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        keyUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.object({
        data: v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [456] })),
          uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
          ),
          display_name: v.pipe(v.string(), v.metadata({ examples: ['provisioned-ci'] })),
          scopes: v.array(v.string()),
          secret: v.pipe(v.string(), v.description('The Environment API-key secret.')),
          last_used_at: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
    .input(
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        keyUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        environmentUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        keyUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('New display name for the key. Must be unique within the environment.'),
            v.metadata({ examples: ['provisioned-ci'] }),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1)),
            v.description(
              "Environment scopes that replace the key's current scopes, such as `environment:deploy` or `environment:*`.",
            ),
            v.metadata({ examples: [['environment:deploy']] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        data: v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [456] })),
          uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174001'] }),
          ),
          display_name: v.pipe(v.string(), v.metadata({ examples: ['provisioned-ci'] })),
          scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['environment:deploy']] })),
          last_used_at: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
      v.array(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the environment variable'),
              v.metadata({ examples: ['MY_SECRET_KEY'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('The value of the environment variable'),
              v.metadata({ examples: ['SK_373892NSHFNCOWFO...'] }),
            ),
          }),
        ),
      ),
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
      v.partial(
        v.strictObject({
          webhook_signing_key: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
              ),
            ),
            v.description(
              'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
            ),
            v.metadata({ examples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'] }),
          ),
        }),
      ),
    )
    .output(
      v.object({
        data: v.object({
          webhook_signing_key: v.pipe(
            v.string(),
            v.description('The new webhook signing key'),
            v.metadata({ examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'] }),
          ),
        }),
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
    .input(v.object({ anyPath: v.string(), $ANY_QUERY_PARAMS: v.string() })),
  postProxyAnyPath: oc
    .route({
      method: 'POST',
      path: '/proxy/{anyPath}',
      summary: 'Proxy POST request',
      description: 'Make a POST request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(v.object({ anyPath: v.string(), $ANY_BODY_PARAMS: v.optional(v.string()) })),
  putProxyAnyPath: oc
    .route({
      method: 'PUT',
      path: '/proxy/{anyPath}',
      summary: 'Proxy PUT request',
      description: 'Make a PUT request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(v.object({ anyPath: v.string(), $ANY_BODY_PARAMS: v.optional(v.string()) })),
  deleteProxyAnyPath: oc
    .route({
      method: 'DELETE',
      path: '/proxy/{anyPath}',
      summary: 'Proxy DELETE request',
      description: 'Make a DELETE request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(v.object({ anyPath: v.string(), $ANY_QUERY_PARAMS: v.string() })),
  patchProxyAnyPath: oc
    .route({
      method: 'PATCH',
      path: '/proxy/{anyPath}',
      summary: 'Proxy PATCH request',
      description: 'Make a PATCH request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(v.object({ anyPath: v.string(), $ANY_BODY_PARAMS: v.optional(v.string()) })),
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
    .output(v.object({ data: ConnectSessionSchema })),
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
    .output(v.object({ data: ConnectSessionSchema })),
  getConnectSession: oc
    .route({
      method: 'GET',
      path: '/connect/session',
      summary: 'Get connect session',
      description: 'Retrieve a connect session',
      successDescription: 'Successfully retrieved a connect session',
    })
    .output(v.object({ data: ConnectSessionSchema })),
  deleteConnectSession: oc.route({
    method: 'DELETE',
    path: '/connect/session',
    summary: 'Delete connect session',
    description: 'Delete a connect session',
    successStatus: 204,
    successDescription: 'Successfully deleted a connect session',
  }),
}
