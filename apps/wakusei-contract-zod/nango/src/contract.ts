import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        search: z.string().min(1).max(255).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CatalogProviderSchema),
        pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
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
    .input(z.object({ provider: z.string() }))
    .output(z.object({ data: CatalogProviderSchema })),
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
      z.object({
        provider: z.string(),
        type: z.enum(['sync', 'tool']).exactOptional(),
        search: z.string().min(1).max(255).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CatalogFunctionSchema),
        pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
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
      z.object({
        provider: z.string(),
        name: z.string(),
        type: z.enum(['sync', 'tool']).exactOptional(),
      }),
    )
    .output(z.object({ data: CatalogFunctionDetailSchema })),
  getProviders: oc
    .route({
      method: 'GET',
      path: '/providers',
      summary: 'List all providers',
      description: 'Returns a list of all available providers',
      successDescription: 'Successfully returned a list of available providers',
    })
    .output(z.object({ data: z.array(ProviderSchema) })),
  getProvidersProvider: oc
    .route({
      method: 'GET',
      path: '/providers/{provider}',
      summary: 'Get a provider',
      description: 'Returns a specific provider',
      successDescription: 'Successfully returned a specific provider',
    })
    .input(z.object({ provider: z.string() }))
    .output(z.object({ data: ProviderSchema })),
  getProvidersProviderTemplates: oc
    .route({
      method: 'GET',
      path: '/providers/{provider}/templates',
      summary: 'List provider templates',
      description:
        'Returns the template functions available in the catalog for a provider. Requires a valid API key (no specific scope).',
      successDescription: "Successfully returned the provider's template functions",
    })
    .input(z.object({ provider: z.string() }))
    .output(z.object({ data: z.array(ProviderTemplateFunctionSchema) })),
  getIntegrations: oc
    .route({
      method: 'GET',
      path: '/integrations',
      summary: 'List integrations',
      description: 'Returns a list of integrations',
      successDescription: 'Successfully returned an integration',
    })
    .output(z.object({ data: z.array(IntegrationSchema) })),
  postIntegrations: oc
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
    .output(z.object({ data: IntegrationSchema })),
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
    .output(z.object({ data: IntegrationSchema })),
  getIntegrationsUniqueKey: oc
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
    .output(z.object({ data: IntegrationFullSchema })),
  deleteIntegrationsUniqueKey: oc
    .route({
      method: 'DELETE',
      path: '/integrations/{uniqueKey}',
      summary: 'Delete an integration',
      description: 'Deletes a specific integration.',
      successDescription: 'Successfully deleted an integration',
    })
    .input(z.object({ uniqueKey: z.string() }))
    .output(z.object({ success: z.boolean() })),
  patchIntegrationsUniqueKey: oc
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
    .output(z.object({ data: IntegrationSchema })),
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
      z.object({
        uniqueKey: z.string(),
        type: z.enum(['sync', 'on-event', 'tool']).exactOptional(),
        search: z.string().min(1).max(255).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        uniqueKey: z.string(),
        name: z.string(),
        type: z.enum(['sync', 'on-event', 'tool']).exactOptional(),
      }),
    )
    .output(z.object({ data: ListedNangoFunctionSchema })),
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
      z.object({
        uniqueKey: z.string(),
        name: z.string(),
        type: z.enum(['action', 'sync', 'tool', 'function']),
      }),
    )
    .output(z.object({ data: z.object({ success: z.boolean() }) })),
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
      z.object({
        connectionId: z.string().exactOptional(),
        search: z.string().exactOptional(),
        endUserId: z.string().exactOptional(),
        endUserOrganizationId: z.string().exactOptional(),
        tags: TagsSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        connection_id: z
          .string()
          .meta({ description: 'The connection ID used to create the connection.' })
          .exactOptional(),
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID that you created on Nango.' }),
        access_token: z
          .string()
          .meta({ description: '(OAuth 2, required) Existing access token.' })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({ description: '(OAuth 2, optional) Pass the refresh token if you have it.' })
          .exactOptional(),
        expires_at: z.iso
          .date()
          .meta({ description: '(OAuth 2, optional) Safer and preferred.' })
          .exactOptional(),
        expires_in: z
          .int()
          .meta({ description: '(OAuth 2, optional) In seconds.' })
          .exactOptional(),
        no_expiration: z
          .boolean()
          .meta({
            description:
              "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
          })
          .exactOptional(),
        oauth_client_id_override: z
          .string()
          .meta({ description: "(OAuth2, optional) Override the integration's OAuth client id" })
          .exactOptional(),
        oauth_client_secret_override: z
          .string()
          .meta({
            description: "(OAuth2, optional) Override the integration's OAuth client secret",
          })
          .exactOptional(),
        oauth_token: z
          .string()
          .meta({
            description: '(OAuth 1, required) The client token to be attached to the connection.',
          })
          .exactOptional(),
        oauth_token_secret: z
          .string()
          .meta({
            description:
              '(OAuth 1, required) The client token secret to be attached to the connection.',
          })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
          })
          .exactOptional(),
        connection_config: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
          })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: '(Basic, required) username to be attached to the connection.' })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: '(Basic, required) password to be attached to the connection.' })
          .exactOptional(),
        api_key: z
          .string()
          .meta({ description: '(API Key, required) API key to be attached to the connection.' })
          .exactOptional(),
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
      z.object({
        connectionId: z.string(),
        provider_config_key: z.string(),
        force_refresh: z.stringbool().exactOptional(),
        refresh_token: z.stringbool().exactOptional(),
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
    .input(z.object({ connectionId: z.string(), provider_config_key: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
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
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          })
          .exactOptional(),
        metadata: z.object({}).exactOptional(),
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
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          })
          .exactOptional(),
        metadata: z.object({}).exactOptional(),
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
    .input(z.object({ connectionId: z.string() })),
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
    .input(z.object({ connectionId: z.string() }))
    .output(z.object({})),
  getConnections: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID that you created on Nango.' }),
        metadata: z
          .object({})
          .meta({
            description:
              '(OAuth, required for some APIs) Metadata to be attached to the connection.',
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
      z.object({
        connectionId: z.string(),
        provider_config_key: z.string(),
        force_refresh: z.stringbool().exactOptional(),
        refresh_token: z.stringbool().exactOptional(),
        refresh_github_app_jwt_token: z.stringbool().exactOptional(),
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
    .input(z.object({ connectionId: z.string(), provider_config_key: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  patchConnectionsConnectionId: oc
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
    .output(z.object({ success: z.boolean().exactOptional() })),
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
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          })
          .exactOptional(),
        metadata: z.object({}).exactOptional(),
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
          .meta({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          })
          .exactOptional(),
        metadata: z.object({}).exactOptional(),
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
    .input(z.object({ format: z.enum(['nango', 'openai']).exactOptional() }))
    .output(
      z.object({
        providerConfigKey: z.string().exactOptional(),
        syncs: z
          .array(
            z.object({
              id: z.number().exactOptional(),
              name: z
                .string()
                .meta({ examples: ['github-issues'] })
                .exactOptional(),
              enabled: z.boolean().exactOptional(),
              type: z
                .string()
                .meta({ examples: ['sync'] })
                .exactOptional(),
              json_schema: z.object({}).exactOptional(),
              runs: z
                .string()
                .meta({ examples: ['every 30 minutes'] })
                .exactOptional(),
              track_deletes: z.boolean().exactOptional(),
              auto_start: z.boolean().exactOptional(),
              last_deployed: z
                .string()
                .meta({ examples: ['2024-02-01T09:09:03.502Z'] })
                .exactOptional(),
              is_public: z.boolean().exactOptional(),
              pre_built: z.boolean().exactOptional(),
              version: z
                .string()
                .meta({ examples: ['0.0.3'] })
                .exactOptional(),
              attributes: z.object({}).exactOptional(),
              input: z.object({}).exactOptional(),
              returns: z.array(z.string().meta({ examples: ['GithubIssue'] })).exactOptional(),
              description: z
                .string()
                .meta({
                  examples: [
                    "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                  ],
                })
                .exactOptional(),
              scopes: z.array(z.string().meta({ examples: ['public_repo'] })).exactOptional(),
              endpoints: z.array(z.object({})).exactOptional(),
              webhookSubscriptions: z.array(z.string()).exactOptional(),
              models: z
                .array(z.object({ name: z.string(), fields: z.array(z.any()).exactOptional() }))
                .exactOptional(),
            }),
          )
          .exactOptional(),
        actions: z
          .array(
            z.object({
              id: z.number().exactOptional(),
              name: z
                .string()
                .meta({ examples: ['github-issues'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['action'] })
                .exactOptional(),
              last_deployed: z
                .string()
                .meta({ examples: ['2024-02-28T20:16:38.052Z'] })
                .exactOptional(),
              is_public: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              pre_built: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              version: z
                .string()
                .meta({ examples: ['4'] })
                .exactOptional(),
              attributes: z.object({}).exactOptional(),
              input: z.object({}).exactOptional(),
              returns: z.object({}).exactOptional(),
              description: z
                .string()
                .meta({
                  examples: [
                    "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                  ],
                })
                .exactOptional(),
              scopes: z.array(z.string().meta({ examples: ['public_repo'] })).exactOptional(),
              endpoints: z.array(z.object({})).exactOptional(),
              models: z
                .array(z.object({ name: z.string(), fields: z.array(z.any()).exactOptional() }))
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Deprecated action definitions. Use tools for new on-demand functions.',
          })
          .exactOptional(),
        'on-events': z.array(z.string()).exactOptional(),
        provider: z
          .string()
          .meta({ examples: ['github'] })
          .exactOptional(),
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
    .input(z.object({ id: z.uuid() }))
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
    .input(z.object({ id: z.uuid() }))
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
      z.object({
        model: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.enum(['added', 'updated', 'deleted']).exactOptional(),
        modified_after: z.iso.datetime({ offset: true }).exactOptional(),
        delta: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          )
          .exactOptional(),
        variant: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        records: z
          .array(
            z.object({
              'your-properties': z
                .string()
                .meta({
                  description: 'The data Nango synced in for you',
                  examples: ['Your synced data, in the schema you (or Nango) defined in script'],
                })
                .exactOptional(),
              _nango_metadata: z
                .object({
                  deleted_at: z
                    .union([z.iso.datetime({ offset: true }), z.null()])
                    .meta({
                      description: 'The timestamp at which Nango detected the record as deleted',
                    })
                    .exactOptional(),
                  last_action: z
                    .enum(['ADDED', 'UPDATED', 'DELETED'])
                    .meta({ description: 'The last action seen on this record' })
                    .exactOptional(),
                  first_seen_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description: 'The timestamp at which Nango first saw this record',
                      examples: ['2023-09-18T15:20:35.941305+00:00'],
                    })
                    .exactOptional(),
                  last_modified_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The timestamp at which Nango last detected a change to this record',
                      examples: ['2023-09-18T15:20:35.941305+00:00'],
                    })
                    .exactOptional(),
                  cursor: z
                    .string()
                    .meta({
                      description:
                        'The current cursor of the record. Use this to fetch records updated after this record',
                      examples: [
                        'MjAyNC0wMy0wNFQwNjo1OTo1MS40NzE0NDEtMDU6MDB8fDE1Y2NjODA1LTY0ZDUtNDk0MC1hN2UwLTQ1ZmM3MDQ5OTdhMQ==',
                      ],
                    })
                    .exactOptional(),
                  pruned_at: z
                    .union([z.iso.datetime({ offset: true }), z.null()])
                    .meta({
                      description: 'The timestamp at which the record payload was pruned (emptied)',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        next_cursor: z
          .string()
          .meta({
            description: 'The base64-encoded cursor for pagination',
            examples: [
              'MjAyMy0xMS0xN1QxMTo0NzoxNC40NDcrMDI6MDB8fDAzZTA1NzIxLWNiZmQtNGYxNS1iYTNhLWFlNjM2Y2MwNmEw==',
            ],
          })
          .exactOptional(),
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
      z.object({
        model: z.string().meta({ description: 'The data model to prune records from' }),
        variant: z.string().meta({ description: 'The variant of the model' }).exactOptional(),
        until_cursor: z
          .string()
          .meta({
            description:
              'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
          }),
        limit: z
          .int()
          .min(1)
          .max(10000)
          .meta({
            description:
              'The maximum number of records to prune in this request. Defaults to 1000.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .int()
          .meta({ description: 'The number of records pruned in this request', examples: [150] }),
        has_more: z
          .boolean()
          .meta({
            description:
              'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
            examples: [true],
          }),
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
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration that you established within Nango.' }),
        connection_id: z
          .string()
          .meta({
            description:
              'The ID of the connection. If omitted, the syncs will be triggered for all relevant connections.',
          })
          .exactOptional(),
        syncs: z.xor([
          z
            .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
            .meta({
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
          z
            .array(
              z
                .object({
                  name: z.string().meta({ description: 'The name of the sync' }),
                  variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
                })
                .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
            )
            .meta({
              description:
                'A list of sync object (with a name and variant properties) that you wish to trigger. If empty, all syncs are triggered',
            }),
        ]),
        opts: z
          .object({
            reset: z
              .boolean()
              .meta({
                description:
                  'If true, clears the checkpoint and lastSyncDate before triggering the sync, causing it to start fresh.',
              })
              .exactOptional(),
            emptyCache: z
              .boolean()
              .meta({
                description:
                  'If true, deletes all cached records associated with the sync before triggering. Must be used with reset=true.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Options for triggering the sync.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean() })),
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
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration that you established within Nango.' }),
        connection_id: z
          .string()
          .meta({
            description:
              'The ID of the connection. If omitted, the syncs will be started for all relevant connections.',
          })
          .exactOptional(),
        syncs: z.xor([
          z
            .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
            .meta({
              description:
                'A list of sync names that you wish to start. If empty, all syncs are triggered',
            }),
          z
            .array(
              z
                .object({
                  name: z.string().meta({ description: 'The name of the sync' }),
                  variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
                })
                .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
            )
            .meta({
              description:
                'A list of sync object (with a name and variant properties) that you wish to start.',
            }),
        ]),
      }),
    )
    .output(z.object({ success: z.boolean() })),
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
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration that you established within Nango.' }),
        connection_id: z
          .string()
          .meta({
            description:
              'The ID of the connection. If omitted, the syncs will be paused for all relevant connections.',
          })
          .exactOptional(),
        syncs: z.xor([
          z
            .array(z.string().meta({ description: 'Sync name', examples: ['github-issues'] }))
            .meta({
              description:
                'A list of sync names that you wish to pause. If empty, all syncs are triggered',
            }),
          z
            .array(
              z
                .object({
                  name: z.string().meta({ description: 'The name of the sync' }),
                  variant: z.string().meta({ description: 'The variant name' }).exactOptional(),
                })
                .meta({ examples: [{ name: 'github-issues', variant: 'custom-variant' }] }),
            )
            .meta({
              description:
                'A list of sync object (with a name and variant properties) that you wish to start.',
            }),
        ]),
      }),
    )
    .output(z.object({ success: z.boolean() })),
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
      z.object({
        provider_config_key: z.string(),
        syncs: z.string(),
        connection_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        syncs: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ description: 'The unique identifier for the sync.' })
                .exactOptional(),
              connection_id: z
                .string()
                .meta({ description: 'The ID of the connection' })
                .exactOptional(),
              name: z.string().meta({ description: 'The name of the sync.' }).exactOptional(),
              variant: z.string().meta({ description: 'The variant of the sync.' }).exactOptional(),
              status: z
                .enum(['RUNNING', 'PAUSED', 'STOPPED', 'SUCCESS', 'ERROR'])
                .meta({ description: 'The current status of the sync.' })
                .exactOptional(),
              type: z
                .enum(['INCREMENTAL', 'INITIAL'])
                .meta({ description: 'The most recent sync type completed', deprecated: true })
                .exactOptional(),
              finishedAt: z
                .string()
                .meta({ description: 'ISO string of the most recently completed sync' })
                .exactOptional(),
              nextScheduledSyncAt: z
                .string()
                .meta({ description: 'ISO string of the next scheduled sync time' })
                .exactOptional(),
              frequency: z
                .string()
                .meta({ description: 'The execution frequency of the sync' })
                .exactOptional(),
              latestResult: z
                .object({})
                .meta({
                  description:
                    'Additional information regarding the latest result of the sync. Contains a model name with added, updated and deleted records',
                })
                .exactOptional(),
              recordCount: z
                .object({})
                .meta({ description: 'Total count of records for each model synced by the sync' })
                .exactOptional(),
              checkpoint: z
                .union([z.object({}), z.null()])
                .meta({
                  description:
                    'Last checkpoint saved during sync execution. Null if no checkpoint exists.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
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
      z.object({
        name: z.string(),
        variant: z.string(),
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID used when creating the connection' }),
        connection_id: z
          .string()
          .meta({ description: 'The ID of the connection to create the sync variant for' }),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'The unique identifier for the created sync variant' }),
        name: z.string().meta({ description: 'The name of the sync' }),
        variant: z.string().meta({ description: 'The name of the variant' }),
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
      z.object({
        name: z.string(),
        variant: z.string(),
        provider_config_key: z
          .string()
          .meta({ description: 'The integration ID used when creating the connection' }),
        connection_id: z
          .string()
          .meta({ description: 'The ID of the connection the sync variant belongs to' }),
      }),
    )
    .output(
      z.object({
        success: z.boolean().meta({ description: 'Indicates if the deletion was successful' }),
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
    .input(z.object({ actionId: z.string() }))
    .output(
      z
        .object({
          'your-properties': z
            .string()
            .meta({
              description: 'The data returned by the action',
              examples: ['The data returned by the action'],
            })
            .exactOptional(),
        })
        .meta({ description: 'The data returned by the action' }),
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
      z.object({
        provider_config_key: z
          .string()
          .meta({ description: 'The ID of the integration you established within Nango' }),
        connection_id: z.string().meta({ description: 'The ID of the connection' }),
        sync_name: z.string().meta({ description: 'The name of the sync you want to update' }),
        sync_variant: z
          .string()
          .meta({ description: 'The variant of the sync you want to update' })
          .exactOptional(),
        frequency: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The frequency you want to set (ex: 'every hour'). Set null to revert to the default frequency. Uses the https://github.com/vercel/ms notations. Min frequency: 30 seconds.",
          }),
      }),
    )
    .output(
      z.object({
        frequency: z.string().meta({ description: 'The updated frequency value' }).exactOptional(),
      }),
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
    .output(z.any()),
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
      z.object({
        action_name: z.string().meta({ description: 'The name of the action to trigger.' }),
        input: z
          .object({})
          .meta({ description: "The necessary input for your action's 'exec' function." })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z
          .object({
            'your-properties': z
              .object({})
              .meta({
                description: 'The data returned by the action',
                examples: ['The data returned by the action'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
          }),
        z
          .object({
            statusUrl: z
              .string()
              .meta({
                description: 'URL to poll for the action result',
                examples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'],
              }),
            id: z
              .string()
              .meta({
                description: 'Unique identifier for the asynchronous action',
                examples: ['35f461d4-e681-4957-ab14-c0ae1609431d'],
              }),
          })
          .meta({
            description:
              'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
          }),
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
            z.strictObject({
              name: z.string().min(1).max(256),
              value: z.string().min(1).max(4000),
            }),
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
                description:
                  'Send webhooks when deprecated asynchronous action functions complete.',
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
    .input(z.object({ environmentUuid: z.uuid() })),
  patchEnvironmentsEnvironmentUuid: oc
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
    .output(z.object({ success: z.literal(true).meta({ examples: [true] }) })),
  getEnvironmentsEnvironmentUuidApiKeys: oc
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
    ),
  getEnvironmentsEnvironmentUuidApiKeysKeyUuid: oc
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
    ),
  deleteEnvironmentsEnvironmentUuidApiKeysKeyUuid: oc
    .route({
      method: 'DELETE',
      path: '/environments/{environmentUuid}/api-keys/{keyUuid}',
      summary: 'Delete an environment API key',
      description: 'Delete an environment API key',
      successDescription: 'Successfully deleted the Environment API key',
    })
    .input(z.object({ environmentUuid: z.uuid(), keyUuid: z.uuid() }))
    .output(z.object({ success: z.boolean().meta({ examples: [true] }) })),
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
      z.array(
        z.object({
          name: z
            .string()
            .meta({
              description: 'The name of the environment variable',
              examples: ['MY_SECRET_KEY'],
            })
            .exactOptional(),
          value: z
            .string()
            .meta({
              description: 'The value of the environment variable',
              examples: ['SK_373892NSHFNCOWFO...'],
            })
            .exactOptional(),
        }),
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
      z.strictObject({
        webhook_signing_key: z
          .uuid()
          .regex(
            /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
          )
          .meta({
            description:
              'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
            examples: ['8a27fe09-327c-43ec-8f75-b1f212904f45'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.object({
          webhook_signing_key: z
            .string()
            .meta({
              description: 'The new webhook signing key',
              examples: ['5f1c0d2e-6a1b-4f3c-9d8e-7b6a5c4d3e2f'],
            }),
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
    .input(z.object({ anyPath: z.string(), $ANY_QUERY_PARAMS: z.string() })),
  postProxyAnyPath: oc
    .route({
      method: 'POST',
      path: '/proxy/{anyPath}',
      summary: 'Proxy POST request',
      description: 'Make a POST request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(z.object({ anyPath: z.string(), $ANY_BODY_PARAMS: z.string().exactOptional() })),
  putProxyAnyPath: oc
    .route({
      method: 'PUT',
      path: '/proxy/{anyPath}',
      summary: 'Proxy PUT request',
      description: 'Make a PUT request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(z.object({ anyPath: z.string(), $ANY_BODY_PARAMS: z.string().exactOptional() })),
  deleteProxyAnyPath: oc
    .route({
      method: 'DELETE',
      path: '/proxy/{anyPath}',
      summary: 'Proxy DELETE request',
      description: 'Make a DELETE request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(z.object({ anyPath: z.string(), $ANY_QUERY_PARAMS: z.string() })),
  patchProxyAnyPath: oc
    .route({
      method: 'PATCH',
      path: '/proxy/{anyPath}',
      summary: 'Proxy PATCH request',
      description: 'Make a PATCH request with the Proxy.',
      successDescription: 'The response exactly as returned by the external API',
    })
    .input(z.object({ anyPath: z.string(), $ANY_BODY_PARAMS: z.string().exactOptional() })),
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
    .output(z.object({ data: ConnectSessionSchema })),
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
    .output(z.object({ data: ConnectSessionSchema })),
  getConnectSession: oc
    .route({
      method: 'GET',
      path: '/connect/session',
      summary: 'Get connect session',
      description: 'Retrieve a connect session',
      successDescription: 'Successfully retrieved a connect session',
    })
    .output(z.object({ data: ConnectSessionSchema })),
  deleteConnectSession: oc.route({
    method: 'DELETE',
    path: '/connect/session',
    summary: 'Delete connect session',
    description: 'Delete a connect session',
    successStatus: 204,
    successDescription: 'Successfully deleted a connect session',
  }),
}
