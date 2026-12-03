import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getVaultAuthorizeServiceIdApplicationId: oc
    .route({
      method: 'GET',
      path: '/vault/authorize/{service_id}/{application_id}',
      tags: ['Connections'],
      summary: 'Authorize',
      description:
        "__In most cases the authorize link is provided in the ``/connections`` endpoint. Normally you don't need to manually generate these links.__\n\nUse this endpoint to authenticate a user with a connector. It will return a 301 redirect to the downstream connector endpoints.\n\nAuth links will have a state parameter included to verify the validity of the request. This is the url your users will use to activate OAuth supported integration providers.\n\nVault handles the complete Authorization Code Grant Type Flow for you and will redirect you to the dynamic redirect uri you have appended to the url in case this is missing the default redirect uri you have configured for your Unify application.\n",
    })
    .input(
      z.object({
        service_id: z.string(),
        application_id: z.string(),
        state: z.string(),
        redirect_uri: z.string(),
        scope: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(' ')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    ),
  getVaultCallback: oc
    .route({
      method: 'GET',
      path: '/vault/callback',
      tags: ['Connections'],
      summary: 'Callback',
      description:
        'This endpoint gets called after the triggering the authorize flow.\n\nCallback links need a state and code parameter to verify the validity of the request.\n',
    })
    .input(z.object({ state: z.string(), code: z.string() })),
  getVaultConnections: oc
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
      z.object({ api: z.string().exactOptional(), configured: z.stringbool().exactOptional() }),
    )
    .output(GetConnectionsResponseSchema),
  getVaultConnectionsUnifiedApiServiceId: oc
    .route({
      method: 'GET',
      path: '/vault/connections/{unified_api}/{service_id}',
      tags: ['Connections'],
      summary: 'Get connection',
      description: 'Get a connection',
      successDescription: 'Connection',
    })
    .input(z.object({ service_id: z.string(), unified_api: z.string() }))
    .output(GetConnectionResponseSchema),
  postVaultConnectionsUnifiedApiServiceId: oc
    .route({
      method: 'POST',
      path: '/vault/connections/{unified_api}/{service_id}',
      tags: ['Connections'],
      summary: 'Create connection',
      description: 'Create an authorized connection\n',
      successDescription: 'Connection created',
    })
    .input(
      z.object({
        service_id: z.string(),
        unified_api: z.string(),
        auth_type: AuthTypeSchema.exactOptional(),
        authorize_url: z
          .string()
          .nullable()
          .meta({
            description:
              "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            examples: [
              'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
            ],
            readOnly: true,
          })
          .exactOptional(),
        configurable_resources: z
          .array(z.string())
          .meta({ examples: [['opportunities', 'companies', 'contacts', 'leads']], readOnly: true })
          .exactOptional(),
        configuration: z
          .array(
            z.object({
              defaults: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({ examples: ['ProductInterest'] })
                      .exactOptional(),
                    options: z.array(FormFieldOptionSchema).exactOptional(),
                    target: z
                      .enum(['custom_fields', 'resource'])
                      .meta({ examples: ['custom_fields'], readOnly: true })
                      .exactOptional(),
                    value: z
                      .union([
                        z.string().meta({ examples: ['GC5000 series'] }),
                        z.int().meta({ examples: [10] }),
                        z.number().meta({ examples: [10.5] }),
                        z.boolean().meta({ examples: [true] }),
                        z.array(
                          z.union([
                            z.string().meta({ examples: ['GC6000 series'] }),
                            z.int().meta({ examples: [10] }),
                            z.number().meta({ examples: [10.5] }),
                          ]),
                        ),
                      ])
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              resource: z
                .string()
                .meta({ examples: ['leads'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        created_at: z
          .number()
          .meta({ examples: [1615563533390], readOnly: true })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
            examples: [true],
          })
          .exactOptional(),
        form_fields: z
          .array(FormFieldSchema)
          .meta({
            description: 'The settings that are wanted to create a connection.',
            examples: [
              [
                {
                  custom_field: false,
                  disabled: false,
                  id: 'instance_url',
                  label: 'Instance url',
                  mask: false,
                  placeholder: '',
                  required: true,
                  sensitive: false,
                  type: 'text',
                  value: 'https://eu28.salesforce.com',
                },
                {
                  custom_field: false,
                  disabled: false,
                  id: 'api_key',
                  label: 'API Key',
                  mask: false,
                  placeholder: '',
                  required: true,
                  sensitive: true,
                  type: 'text',
                  value: '123455677',
                },
              ],
            ],
            readOnly: true,
          })
          .exactOptional(),
        has_guide: z
          .boolean()
          .meta({
            description:
              'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
            examples: [true],
            readOnly: true,
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description: 'A visual icon of the connection, that will be shown in the Vault',
            examples: [
              'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
            ],
            readOnly: true,
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the connection.',
            examples: ['crm+salesforce'],
            readOnly: true,
          })
          .exactOptional(),
        integration_state: IntegrationStateSchema.exactOptional(),
        logo: z
          .string()
          .meta({
            description: 'The logo of the connection, that will be shown in the Vault',
            examples: [
              'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
            ],
            readOnly: true,
          })
          .exactOptional(),
        metadata: z
          .looseObject({})
          .nullable()
          .meta({
            description: 'Attach your own consumer specific metadata',
            examples: [
              {
                account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                plan: 'enterprise',
              },
            ],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the connection',
            examples: ['Salesforce'],
            readOnly: true,
          })
          .exactOptional(),
        oauth_grant_type: OAuthGrantTypeSchema.exactOptional(),
        resource_schema_support: z
          .array(z.string())
          .meta({ examples: [['leads']], readOnly: true })
          .exactOptional(),
        resource_settings_support: z
          .array(z.string())
          .meta({ examples: [['leads']], readOnly: true })
          .exactOptional(),
        revoke_url: z
          .string()
          .nullable()
          .meta({
            description:
              "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            examples: [
              'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
            ],
            readOnly: true,
          })
          .exactOptional(),
        settings: z
          .looseObject({})
          .nullable()
          .meta({
            description:
              'Connection settings. Values will persist to `form_fields` with corresponding id',
            examples: [{ api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' }],
          })
          .exactOptional(),
        settings_required_for_authorization: z
          .array(z.string())
          .meta({
            description:
              'List of settings that are required to be configured on integration before authorization can occur',
            examples: [['client_id', 'client_secret']],
            readOnly: true,
          })
          .exactOptional(),
        state: ConnectionStateSchema.exactOptional(),
        status: z
          .enum(['live', 'upcoming', 'requested'])
          .meta({ description: 'Status of the connection.', readOnly: true })
          .exactOptional(),
        subscriptions: z.array(WebhookSubscriptionSchema).meta({ readOnly: true }).exactOptional(),
        tag_line: z
          .string()
          .meta({
            examples: [
              'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
            ],
            readOnly: true,
          })
          .exactOptional(),
        updated_at: z
          .number()
          .nullable()
          .meta({ examples: [1616662325753], readOnly: true })
          .exactOptional(),
        validation_support: z.boolean().meta({ readOnly: true }).exactOptional(),
        website: z
          .string()
          .meta({
            description: 'The website URL of the connection',
            examples: ['https://www.salesforce.com'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(CreateConnectionResponseSchema),
  deleteVaultConnectionsUnifiedApiServiceId: oc
    .route({
      method: 'DELETE',
      path: '/vault/connections/{unified_api}/{service_id}',
      tags: ['Connections'],
      summary: 'Deletes a connection',
      description: 'Deletes a connection',
      successStatus: 204,
      successDescription: 'Resource deleted',
    })
    .input(z.object({ service_id: z.string(), unified_api: z.string() })),
  patchVaultConnectionsUnifiedApiServiceId: oc
    .route({
      method: 'PATCH',
      path: '/vault/connections/{unified_api}/{service_id}',
      tags: ['Connections'],
      summary: 'Update connection',
      description: 'Update a connection',
      successDescription: 'Connection updated',
    })
    .input(
      z.object({
        service_id: z.string(),
        unified_api: z.string(),
        auth_type: AuthTypeSchema.exactOptional(),
        authorize_url: z
          .string()
          .nullable()
          .meta({
            description:
              "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            examples: [
              'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
            ],
            readOnly: true,
          })
          .exactOptional(),
        configurable_resources: z
          .array(z.string())
          .meta({ examples: [['opportunities', 'companies', 'contacts', 'leads']], readOnly: true })
          .exactOptional(),
        configuration: z
          .array(
            z.object({
              defaults: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({ examples: ['ProductInterest'] })
                      .exactOptional(),
                    options: z.array(FormFieldOptionSchema).exactOptional(),
                    target: z
                      .enum(['custom_fields', 'resource'])
                      .meta({ examples: ['custom_fields'], readOnly: true })
                      .exactOptional(),
                    value: z
                      .union([
                        z.string().meta({ examples: ['GC5000 series'] }),
                        z.int().meta({ examples: [10] }),
                        z.number().meta({ examples: [10.5] }),
                        z.boolean().meta({ examples: [true] }),
                        z.array(
                          z.union([
                            z.string().meta({ examples: ['GC6000 series'] }),
                            z.int().meta({ examples: [10] }),
                            z.number().meta({ examples: [10.5] }),
                          ]),
                        ),
                      ])
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              resource: z
                .string()
                .meta({ examples: ['leads'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        created_at: z
          .number()
          .meta({ examples: [1615563533390], readOnly: true })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
            examples: [true],
          })
          .exactOptional(),
        form_fields: z
          .array(FormFieldSchema)
          .meta({
            description: 'The settings that are wanted to create a connection.',
            examples: [
              [
                {
                  custom_field: false,
                  disabled: false,
                  id: 'instance_url',
                  label: 'Instance url',
                  mask: false,
                  placeholder: '',
                  required: true,
                  sensitive: false,
                  type: 'text',
                  value: 'https://eu28.salesforce.com',
                },
                {
                  custom_field: false,
                  disabled: false,
                  id: 'api_key',
                  label: 'API Key',
                  mask: false,
                  placeholder: '',
                  required: true,
                  sensitive: true,
                  type: 'text',
                  value: '123455677',
                },
              ],
            ],
            readOnly: true,
          })
          .exactOptional(),
        has_guide: z
          .boolean()
          .meta({
            description:
              'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
            examples: [true],
            readOnly: true,
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description: 'A visual icon of the connection, that will be shown in the Vault',
            examples: [
              'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
            ],
            readOnly: true,
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the connection.',
            examples: ['crm+salesforce'],
            readOnly: true,
          })
          .exactOptional(),
        integration_state: IntegrationStateSchema.exactOptional(),
        logo: z
          .string()
          .meta({
            description: 'The logo of the connection, that will be shown in the Vault',
            examples: [
              'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
            ],
            readOnly: true,
          })
          .exactOptional(),
        metadata: z
          .looseObject({})
          .nullable()
          .meta({
            description: 'Attach your own consumer specific metadata',
            examples: [
              {
                account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                plan: 'enterprise',
              },
            ],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the connection',
            examples: ['Salesforce'],
            readOnly: true,
          })
          .exactOptional(),
        oauth_grant_type: OAuthGrantTypeSchema.exactOptional(),
        resource_schema_support: z
          .array(z.string())
          .meta({ examples: [['leads']], readOnly: true })
          .exactOptional(),
        resource_settings_support: z
          .array(z.string())
          .meta({ examples: [['leads']], readOnly: true })
          .exactOptional(),
        revoke_url: z
          .string()
          .nullable()
          .meta({
            description:
              "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            examples: [
              'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
            ],
            readOnly: true,
          })
          .exactOptional(),
        settings: z
          .looseObject({})
          .nullable()
          .meta({
            description:
              'Connection settings. Values will persist to `form_fields` with corresponding id',
            examples: [{ api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' }],
          })
          .exactOptional(),
        settings_required_for_authorization: z
          .array(z.string())
          .meta({
            description:
              'List of settings that are required to be configured on integration before authorization can occur',
            examples: [['client_id', 'client_secret']],
            readOnly: true,
          })
          .exactOptional(),
        state: ConnectionStateSchema.exactOptional(),
        status: z
          .enum(['live', 'upcoming', 'requested'])
          .meta({ description: 'Status of the connection.', readOnly: true })
          .exactOptional(),
        subscriptions: z.array(WebhookSubscriptionSchema).meta({ readOnly: true }).exactOptional(),
        tag_line: z
          .string()
          .meta({
            examples: [
              'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
            ],
            readOnly: true,
          })
          .exactOptional(),
        updated_at: z
          .number()
          .nullable()
          .meta({ examples: [1616662325753], readOnly: true })
          .exactOptional(),
        validation_support: z.boolean().meta({ readOnly: true }).exactOptional(),
        website: z
          .string()
          .meta({
            description: 'The website URL of the connection',
            examples: ['https://www.salesforce.com'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(UpdateConnectionResponseSchema),
  postVaultConnectionsUnifiedApiServiceIdImport: oc
    .route({
      method: 'POST',
      path: '/vault/connections/{unified_api}/{service_id}/import',
      tags: ['Connections'],
      summary: 'Import connection',
      description: 'Import an authorized connection.\n',
      successDescription: 'Connection created',
    })
    .input(
      z.object({
        service_id: z.string(),
        unified_api: z.string(),
        credentials: z
          .strictObject({
            access_token: z
              .string()
              .meta({
                description: 'Access token',
                examples: ['1234567890abcdefghijklmnopqrstuvwxyz'],
              })
              .exactOptional(),
            expires_in: z
              .int()
              .nullable()
              .meta({
                description:
                  'The number of seconds until the token expires. If omitted the token will be queued for refresh.',
                examples: [3600],
              })
              .exactOptional(),
            issued_at: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description:
                  'The datetime at which the token was issued. If omitted the token will be queued for refresh.',
                examples: ['2020-01-01T00:00:00Z'],
              })
              .exactOptional(),
            refresh_token: z
              .string()
              .meta({
                description: 'The refresh token can be used to obtain a new access token.',
                examples: ['1234567890abcdefghijklmnopqrstuvwxyz'],
              }),
          })
          .meta({
            examples: [
              {
                access_token:
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
                refresh_token:
                  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.cThIIoDvwdueQB468K5xDc5633seEFoqwxjF_xSJyQQ',
              },
            ],
          })
          .exactOptional(),
        metadata: z
          .looseObject({})
          .nullable()
          .meta({
            description: 'Attach your own consumer specific metadata',
            examples: [
              {
                account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                plan: 'enterprise',
              },
            ],
          })
          .exactOptional(),
        settings: z
          .object({})
          .nullable()
          .meta({
            description:
              'Connection settings. Values will persist to `form_fields` with corresponding id',
            examples: [{ instance_url: 'https://eu28.salesforce.com' }],
          })
          .exactOptional(),
      }),
    )
    .output(CreateConnectionResponseSchema),
  postVaultConnectionsUnifiedApiServiceIdToken: oc
    .route({
      method: 'POST',
      path: '/vault/connections/{unified_api}/{service_id}/token',
      tags: ['Connections'],
      summary: 'Get Access Token',
      description:
        'Get an access token for a connection and store it in Vault. Currently only supported for connections with the client_credentials OAuth grant type.\n\nNote that the access token will not be returned in the response. A 200 response code indicates a valid access token was stored on the connection.\n',
      successDescription: 'Connection',
    })
    .input(z.object({ service_id: z.string(), unified_api: z.string() }))
    .output(GetConnectionResponseSchema),
  getVaultConnectionsUnifiedApiServiceIdResourceConfig: oc
    .route({
      method: 'GET',
      path: '/vault/connections/{unified_api}/{service_id}/{resource}/config',
      tags: ['Connections'],
      summary: 'Get resource settings',
      description:
        'This endpoint returns custom settings and their defaults required by connection for a given resource.\n',
      successDescription: 'Connection',
    })
    .input(z.object({ unified_api: z.string(), service_id: z.string(), resource: z.string() }))
    .output(GetConnectionResponseSchema),
  patchVaultConnectionsUnifiedApiServiceIdResourceConfig: oc
    .route({
      method: 'PATCH',
      path: '/vault/connections/{unified_api}/{service_id}/{resource}/config',
      tags: ['Connections'],
      summary: 'Update settings',
      description: "Update default values for a connection's resource settings",
      successDescription: 'Connection updated',
    })
    .input(
      z.object({
        service_id: z.string(),
        unified_api: z.string(),
        resource: z.string(),
        auth_type: AuthTypeSchema.exactOptional(),
        authorize_url: z
          .string()
          .nullable()
          .meta({
            description:
              "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            examples: [
              'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
            ],
            readOnly: true,
          })
          .exactOptional(),
        configurable_resources: z
          .array(z.string())
          .meta({ examples: [['opportunities', 'companies', 'contacts', 'leads']], readOnly: true })
          .exactOptional(),
        configuration: z
          .array(
            z.object({
              defaults: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({ examples: ['ProductInterest'] })
                      .exactOptional(),
                    options: z.array(FormFieldOptionSchema).exactOptional(),
                    target: z
                      .enum(['custom_fields', 'resource'])
                      .meta({ examples: ['custom_fields'], readOnly: true })
                      .exactOptional(),
                    value: z
                      .union([
                        z.string().meta({ examples: ['GC5000 series'] }),
                        z.int().meta({ examples: [10] }),
                        z.number().meta({ examples: [10.5] }),
                        z.boolean().meta({ examples: [true] }),
                        z.array(
                          z.union([
                            z.string().meta({ examples: ['GC6000 series'] }),
                            z.int().meta({ examples: [10] }),
                            z.number().meta({ examples: [10.5] }),
                          ]),
                        ),
                      ])
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              resource: z
                .string()
                .meta({ examples: ['leads'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        created_at: z
          .number()
          .meta({ examples: [1615563533390], readOnly: true })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
            examples: [true],
          })
          .exactOptional(),
        form_fields: z
          .array(FormFieldSchema)
          .meta({
            description: 'The settings that are wanted to create a connection.',
            examples: [
              [
                {
                  custom_field: false,
                  disabled: false,
                  id: 'instance_url',
                  label: 'Instance url',
                  mask: false,
                  placeholder: '',
                  required: true,
                  sensitive: false,
                  type: 'text',
                  value: 'https://eu28.salesforce.com',
                },
                {
                  custom_field: false,
                  disabled: false,
                  id: 'api_key',
                  label: 'API Key',
                  mask: false,
                  placeholder: '',
                  required: true,
                  sensitive: true,
                  type: 'text',
                  value: '123455677',
                },
              ],
            ],
            readOnly: true,
          })
          .exactOptional(),
        has_guide: z
          .boolean()
          .meta({
            description:
              'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
            examples: [true],
            readOnly: true,
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({
            description: 'A visual icon of the connection, that will be shown in the Vault',
            examples: [
              'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
            ],
            readOnly: true,
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier of the connection.',
            examples: ['crm+salesforce'],
            readOnly: true,
          })
          .exactOptional(),
        integration_state: IntegrationStateSchema.exactOptional(),
        logo: z
          .string()
          .meta({
            description: 'The logo of the connection, that will be shown in the Vault',
            examples: [
              'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
            ],
            readOnly: true,
          })
          .exactOptional(),
        metadata: z
          .looseObject({})
          .nullable()
          .meta({
            description: 'Attach your own consumer specific metadata',
            examples: [
              {
                account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                plan: 'enterprise',
              },
            ],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the connection',
            examples: ['Salesforce'],
            readOnly: true,
          })
          .exactOptional(),
        oauth_grant_type: OAuthGrantTypeSchema.exactOptional(),
        resource_schema_support: z
          .array(z.string())
          .meta({ examples: [['leads']], readOnly: true })
          .exactOptional(),
        resource_settings_support: z
          .array(z.string())
          .meta({ examples: [['leads']], readOnly: true })
          .exactOptional(),
        revoke_url: z
          .string()
          .nullable()
          .meta({
            description:
              "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            examples: [
              'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
            ],
            readOnly: true,
          })
          .exactOptional(),
        settings: z
          .looseObject({})
          .nullable()
          .meta({
            description:
              'Connection settings. Values will persist to `form_fields` with corresponding id',
            examples: [{ api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' }],
          })
          .exactOptional(),
        settings_required_for_authorization: z
          .array(z.string())
          .meta({
            description:
              'List of settings that are required to be configured on integration before authorization can occur',
            examples: [['client_id', 'client_secret']],
            readOnly: true,
          })
          .exactOptional(),
        state: ConnectionStateSchema.exactOptional(),
        status: z
          .enum(['live', 'upcoming', 'requested'])
          .meta({ description: 'Status of the connection.', readOnly: true })
          .exactOptional(),
        subscriptions: z.array(WebhookSubscriptionSchema).meta({ readOnly: true }).exactOptional(),
        tag_line: z
          .string()
          .meta({
            examples: [
              'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
            ],
            readOnly: true,
          })
          .exactOptional(),
        updated_at: z
          .number()
          .nullable()
          .meta({ examples: [1616662325753], readOnly: true })
          .exactOptional(),
        validation_support: z.boolean().meta({ readOnly: true }).exactOptional(),
        website: z
          .string()
          .meta({
            description: 'The website URL of the connection',
            examples: ['https://www.salesforce.com'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(UpdateConnectionResponseSchema),
  getVaultConsumers: oc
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
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(GetConsumersResponseSchema),
  postVaultConsumers: oc
    .route({
      method: 'POST',
      path: '/vault/consumers',
      tags: ['Consumers'],
      summary: 'Create consumer',
      description: 'Create a consumer',
      successDescription: 'Consumer created',
    })
    .input(ConsumerSchema)
    .output(CreateConsumerResponseSchema),
  getVaultConsumersConsumerId: oc
    .route({
      method: 'GET',
      path: '/vault/consumers/{consumer_id}',
      tags: ['Consumers'],
      summary: 'Get consumer',
      description:
        'Consumer detail including their aggregated counts with the connections they have authorized.\n',
      successDescription: 'Consumer',
    })
    .input(z.object({ consumer_id: z.string() }))
    .output(GetConsumerResponseSchema),
  deleteVaultConsumersConsumerId: oc
    .route({
      method: 'DELETE',
      path: '/vault/consumers/{consumer_id}',
      tags: ['Consumers'],
      summary: 'Delete consumer',
      description: 'Delete consumer and all their connections, including credentials.',
      successDescription: 'Consumer deleted',
    })
    .input(z.object({ consumer_id: z.string() }))
    .output(DeleteConsumerResponseSchema),
  patchVaultConsumersConsumerId: oc
    .route({
      method: 'PATCH',
      path: '/vault/consumers/{consumer_id}',
      tags: ['Consumers'],
      summary: 'Update consumer',
      description: 'Update consumer metadata such as name and email.',
      successDescription: 'Consumer updated',
    })
    .input(z.object({ consumer_id: z.string(), metadata: ConsumerMetadataSchema.exactOptional() }))
    .output(UpdateConsumerResponseSchema),
  getVaultConsumersConsumerIdStats: oc
    .route({
      method: 'GET',
      path: '/vault/consumers/{consumer_id}/stats',
      tags: ['Consumers'],
      summary: 'Consumer request counts',
      description: 'Get consumer request counts within a given datetime range.\n',
      successDescription: 'Consumers Request Counts within Date Range',
    })
    .input(
      z.object({ consumer_id: z.string(), start_datetime: z.string(), end_datetime: z.string() }),
    )
    .output(ConsumerRequestCountsInDateRangeResponseSchema),
  getVaultLogs: oc
    .route({
      method: 'GET',
      path: '/vault/logs',
      tags: ['Logs'],
      summary: 'Get all consumer request logs',
      description: 'This endpoint includes all consumer request logs.\n',
      successDescription: 'Logs',
    })
    .input(
      z.object({
        filter: LogsFilterSchema.exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(GetLogsResponseSchema),
  getVaultRevokeServiceIdApplicationId: oc
    .route({
      method: 'GET',
      path: '/vault/revoke/{service_id}/{application_id}',
      tags: ['Connections'],
      summary: 'Revoke connection',
      description:
        "__In most cases the authorize link is provided in the ``/connections`` endpoint. Normally you don't need to manually generate these links.__\n\nUse this endpoint to revoke an existing OAuth connector.\n\nAuth links will have a state parameter included to verify the validity of the request. This is the url your users will use to activate OAuth supported integration providers.\n\nVault handles the complete revoke flow for you and will redirect you to the dynamic redirect uri you have appended to the url in case this is missing the default redirect uri you have configured for your Unify application.\n",
    })
    .input(
      z.object({
        service_id: z.string(),
        application_id: z.string(),
        state: z.string(),
        redirect_uri: z.string(),
      }),
    ),
  postVaultSessions: oc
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
    .output(CreateSessionResponseSchema),
}
