import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        service_id: v.string(),
        application_id: v.string(),
        state: v.string(),
        redirect_uri: v.string(),
        scope: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(' ')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
    .input(v.object({ state: v.string(), code: v.string() })),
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
      v.object({
        api: v.optional(v.string()),
        configured: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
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
    .input(v.object({ service_id: v.string(), unified_api: v.string() }))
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
      v.object({
        service_id: v.string(),
        unified_api: v.string(),
        auth_type: v.optional(AuthTypeSchema),
        authorize_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            ),
            v.metadata({
              examples: [
                'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
        ),
        configurable_resources: v.optional(
          v.pipe(
            v.array(v.string()),
            v.metadata({
              examples: [['opportunities', 'companies', 'contacts', 'leads']],
              readOnly: true,
            }),
          ),
        ),
        configuration: v.optional(
          v.array(
            v.partial(
              v.object({
                defaults: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.metadata({ examples: ['ProductInterest'] })),
                      options: v.array(FormFieldOptionSchema),
                      target: v.pipe(
                        v.picklist(['custom_fields', 'resource']),
                        v.metadata({ examples: ['custom_fields'], readOnly: true }),
                      ),
                      value: v.union([
                        v.pipe(v.string(), v.metadata({ examples: ['GC5000 series'] })),
                        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
                        v.pipe(v.number(), v.metadata({ examples: [10.5] })),
                        v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                        v.array(
                          v.union([
                            v.pipe(v.string(), v.metadata({ examples: ['GC6000 series'] })),
                            v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
                            v.pipe(v.number(), v.metadata({ examples: [10.5] })),
                          ]),
                        ),
                      ]),
                    }),
                  ),
                ),
                resource: v.pipe(v.string(), v.metadata({ examples: ['leads'] })),
              }),
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(v.number(), v.metadata({ examples: [1615563533390], readOnly: true })),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        form_fields: v.optional(
          v.pipe(
            v.array(FormFieldSchema),
            v.description('The settings that are wanted to create a connection.'),
            v.metadata({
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
            }),
          ),
        ),
        has_guide: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
            ),
            v.metadata({ examples: [true], readOnly: true }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description('A visual icon of the connection, that will be shown in the Vault'),
            v.metadata({
              examples: [
                'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
              ],
              readOnly: true,
            }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the connection.'),
            v.metadata({ examples: ['crm+salesforce'], readOnly: true }),
          ),
        ),
        integration_state: v.optional(IntegrationStateSchema),
        logo: v.optional(
          v.pipe(
            v.string(),
            v.description('The logo of the connection, that will be shown in the Vault'),
            v.metadata({
              examples: [
                'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
              ],
              readOnly: true,
            }),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(v.partial(v.looseObject({}))),
            v.description('Attach your own consumer specific metadata'),
            v.metadata({
              examples: [
                {
                  account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                  plan: 'enterprise',
                },
              ],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the connection'),
            v.metadata({ examples: ['Salesforce'], readOnly: true }),
          ),
        ),
        oauth_grant_type: v.optional(OAuthGrantTypeSchema),
        resource_schema_support: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['leads']], readOnly: true })),
        ),
        resource_settings_support: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['leads']], readOnly: true })),
        ),
        revoke_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            ),
            v.metadata({
              examples: [
                'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.nullable(v.partial(v.looseObject({}))),
            v.description(
              'Connection settings. Values will persist to `form_fields` with corresponding id',
            ),
            v.metadata({
              examples: [{ api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' }],
            }),
          ),
        ),
        settings_required_for_authorization: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of settings that are required to be configured on integration before authorization can occur',
            ),
            v.metadata({ examples: [['client_id', 'client_secret']], readOnly: true }),
          ),
        ),
        state: v.optional(ConnectionStateSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['live', 'upcoming', 'requested']),
            v.description('Status of the connection.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        subscriptions: v.optional(
          v.pipe(v.array(WebhookSubscriptionSchema), v.metadata({ readOnly: true })),
        ),
        tag_line: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
              ],
              readOnly: true,
            }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(v.nullable(v.number()), v.metadata({ examples: [1616662325753], readOnly: true })),
        ),
        validation_support: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        website: v.optional(
          v.pipe(
            v.string(),
            v.description('The website URL of the connection'),
            v.metadata({ examples: ['https://www.salesforce.com'], readOnly: true }),
          ),
        ),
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
    .input(v.object({ service_id: v.string(), unified_api: v.string() })),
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
      v.object({
        service_id: v.string(),
        unified_api: v.string(),
        auth_type: v.optional(AuthTypeSchema),
        authorize_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            ),
            v.metadata({
              examples: [
                'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
        ),
        configurable_resources: v.optional(
          v.pipe(
            v.array(v.string()),
            v.metadata({
              examples: [['opportunities', 'companies', 'contacts', 'leads']],
              readOnly: true,
            }),
          ),
        ),
        configuration: v.optional(
          v.array(
            v.partial(
              v.object({
                defaults: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.metadata({ examples: ['ProductInterest'] })),
                      options: v.array(FormFieldOptionSchema),
                      target: v.pipe(
                        v.picklist(['custom_fields', 'resource']),
                        v.metadata({ examples: ['custom_fields'], readOnly: true }),
                      ),
                      value: v.union([
                        v.pipe(v.string(), v.metadata({ examples: ['GC5000 series'] })),
                        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
                        v.pipe(v.number(), v.metadata({ examples: [10.5] })),
                        v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                        v.array(
                          v.union([
                            v.pipe(v.string(), v.metadata({ examples: ['GC6000 series'] })),
                            v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
                            v.pipe(v.number(), v.metadata({ examples: [10.5] })),
                          ]),
                        ),
                      ]),
                    }),
                  ),
                ),
                resource: v.pipe(v.string(), v.metadata({ examples: ['leads'] })),
              }),
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(v.number(), v.metadata({ examples: [1615563533390], readOnly: true })),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        form_fields: v.optional(
          v.pipe(
            v.array(FormFieldSchema),
            v.description('The settings that are wanted to create a connection.'),
            v.metadata({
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
            }),
          ),
        ),
        has_guide: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
            ),
            v.metadata({ examples: [true], readOnly: true }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description('A visual icon of the connection, that will be shown in the Vault'),
            v.metadata({
              examples: [
                'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
              ],
              readOnly: true,
            }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the connection.'),
            v.metadata({ examples: ['crm+salesforce'], readOnly: true }),
          ),
        ),
        integration_state: v.optional(IntegrationStateSchema),
        logo: v.optional(
          v.pipe(
            v.string(),
            v.description('The logo of the connection, that will be shown in the Vault'),
            v.metadata({
              examples: [
                'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
              ],
              readOnly: true,
            }),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(v.partial(v.looseObject({}))),
            v.description('Attach your own consumer specific metadata'),
            v.metadata({
              examples: [
                {
                  account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                  plan: 'enterprise',
                },
              ],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the connection'),
            v.metadata({ examples: ['Salesforce'], readOnly: true }),
          ),
        ),
        oauth_grant_type: v.optional(OAuthGrantTypeSchema),
        resource_schema_support: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['leads']], readOnly: true })),
        ),
        resource_settings_support: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['leads']], readOnly: true })),
        ),
        revoke_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            ),
            v.metadata({
              examples: [
                'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.nullable(v.partial(v.looseObject({}))),
            v.description(
              'Connection settings. Values will persist to `form_fields` with corresponding id',
            ),
            v.metadata({
              examples: [{ api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' }],
            }),
          ),
        ),
        settings_required_for_authorization: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of settings that are required to be configured on integration before authorization can occur',
            ),
            v.metadata({ examples: [['client_id', 'client_secret']], readOnly: true }),
          ),
        ),
        state: v.optional(ConnectionStateSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['live', 'upcoming', 'requested']),
            v.description('Status of the connection.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        subscriptions: v.optional(
          v.pipe(v.array(WebhookSubscriptionSchema), v.metadata({ readOnly: true })),
        ),
        tag_line: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
              ],
              readOnly: true,
            }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(v.nullable(v.number()), v.metadata({ examples: [1616662325753], readOnly: true })),
        ),
        validation_support: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        website: v.optional(
          v.pipe(
            v.string(),
            v.description('The website URL of the connection'),
            v.metadata({ examples: ['https://www.salesforce.com'], readOnly: true }),
          ),
        ),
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
      v.object({
        service_id: v.string(),
        unified_api: v.string(),
        credentials: v.optional(
          v.pipe(
            v.strictObject({
              access_token: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Access token'),
                  v.metadata({ examples: ['1234567890abcdefghijklmnopqrstuvwxyz'] }),
                ),
              ),
              expires_in: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'The number of seconds until the token expires. If omitted the token will be queued for refresh.',
                  ),
                  v.metadata({ examples: [3600] }),
                ),
              ),
              issued_at: v.optional(
                v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'The datetime at which the token was issued. If omitted the token will be queued for refresh.',
                  ),
                  v.metadata({ examples: ['2020-01-01T00:00:00Z'] }),
                ),
              ),
              refresh_token: v.pipe(
                v.string(),
                v.description('The refresh token can be used to obtain a new access token.'),
                v.metadata({ examples: ['1234567890abcdefghijklmnopqrstuvwxyz'] }),
              ),
            }),
            v.metadata({
              examples: [
                {
                  access_token:
                    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
                  refresh_token:
                    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.cThIIoDvwdueQB468K5xDc5633seEFoqwxjF_xSJyQQ',
                },
              ],
            }),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(v.partial(v.looseObject({}))),
            v.description('Attach your own consumer specific metadata'),
            v.metadata({
              examples: [
                {
                  account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                  plan: 'enterprise',
                },
              ],
            }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Connection settings. Values will persist to `form_fields` with corresponding id',
            ),
            v.metadata({ examples: [{ instance_url: 'https://eu28.salesforce.com' }] }),
          ),
        ),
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
    .input(v.object({ service_id: v.string(), unified_api: v.string() }))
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
    .input(v.object({ unified_api: v.string(), service_id: v.string(), resource: v.string() }))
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
      v.object({
        service_id: v.string(),
        unified_api: v.string(),
        resource: v.string(),
        auth_type: v.optional(AuthTypeSchema),
        authorize_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            ),
            v.metadata({
              examples: [
                'https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
        ),
        configurable_resources: v.optional(
          v.pipe(
            v.array(v.string()),
            v.metadata({
              examples: [['opportunities', 'companies', 'contacts', 'leads']],
              readOnly: true,
            }),
          ),
        ),
        configuration: v.optional(
          v.array(
            v.partial(
              v.object({
                defaults: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.metadata({ examples: ['ProductInterest'] })),
                      options: v.array(FormFieldOptionSchema),
                      target: v.pipe(
                        v.picklist(['custom_fields', 'resource']),
                        v.metadata({ examples: ['custom_fields'], readOnly: true }),
                      ),
                      value: v.union([
                        v.pipe(v.string(), v.metadata({ examples: ['GC5000 series'] })),
                        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
                        v.pipe(v.number(), v.metadata({ examples: [10.5] })),
                        v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                        v.array(
                          v.union([
                            v.pipe(v.string(), v.metadata({ examples: ['GC6000 series'] })),
                            v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
                            v.pipe(v.number(), v.metadata({ examples: [10.5] })),
                          ]),
                        ),
                      ]),
                    }),
                  ),
                ),
                resource: v.pipe(v.string(), v.metadata({ examples: ['leads'] })),
              }),
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(v.number(), v.metadata({ examples: [1615563533390], readOnly: true })),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        form_fields: v.optional(
          v.pipe(
            v.array(FormFieldSchema),
            v.description('The settings that are wanted to create a connection.'),
            v.metadata({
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
            }),
          ),
        ),
        has_guide: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).',
            ),
            v.metadata({ examples: [true], readOnly: true }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description('A visual icon of the connection, that will be shown in the Vault'),
            v.metadata({
              examples: [
                'https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png',
              ],
              readOnly: true,
            }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of the connection.'),
            v.metadata({ examples: ['crm+salesforce'], readOnly: true }),
          ),
        ),
        integration_state: v.optional(IntegrationStateSchema),
        logo: v.optional(
          v.pipe(
            v.string(),
            v.description('The logo of the connection, that will be shown in the Vault'),
            v.metadata({
              examples: [
                'https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg',
              ],
              readOnly: true,
            }),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.nullable(v.partial(v.looseObject({}))),
            v.description('Attach your own consumer specific metadata'),
            v.metadata({
              examples: [
                {
                  account: { id: 'c01458a5-7276-41ce-bc19-639906b0450a', name: 'My Company' },
                  plan: 'enterprise',
                },
              ],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the connection'),
            v.metadata({ examples: ['Salesforce'], readOnly: true }),
          ),
        ),
        oauth_grant_type: v.optional(OAuthGrantTypeSchema),
        resource_schema_support: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['leads']], readOnly: true })),
        ),
        resource_settings_support: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['leads']], readOnly: true })),
        ),
        revoke_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
            ),
            v.metadata({
              examples: [
                'https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>',
              ],
              readOnly: true,
            }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.nullable(v.partial(v.looseObject({}))),
            v.description(
              'Connection settings. Values will persist to `form_fields` with corresponding id',
            ),
            v.metadata({
              examples: [{ api_key: '12345xxxxxx', instance_url: 'https://eu28.salesforce.com' }],
            }),
          ),
        ),
        settings_required_for_authorization: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of settings that are required to be configured on integration before authorization can occur',
            ),
            v.metadata({ examples: [['client_id', 'client_secret']], readOnly: true }),
          ),
        ),
        state: v.optional(ConnectionStateSchema),
        status: v.optional(
          v.pipe(
            v.picklist(['live', 'upcoming', 'requested']),
            v.description('Status of the connection.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        subscriptions: v.optional(
          v.pipe(v.array(WebhookSubscriptionSchema), v.metadata({ readOnly: true })),
        ),
        tag_line: v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.',
              ],
              readOnly: true,
            }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(v.nullable(v.number()), v.metadata({ examples: [1616662325753], readOnly: true })),
        ),
        validation_support: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        website: v.optional(
          v.pipe(
            v.string(),
            v.description('The website URL of the connection'),
            v.metadata({ examples: ['https://www.salesforce.com'], readOnly: true }),
          ),
        ),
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
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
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
    .input(v.object({ consumer_id: v.string() }))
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
    .input(v.object({ consumer_id: v.string() }))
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
    .input(v.object({ consumer_id: v.string(), metadata: v.optional(ConsumerMetadataSchema) }))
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
      v.object({ consumer_id: v.string(), start_datetime: v.string(), end_datetime: v.string() }),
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
      v.object({
        filter: v.optional(LogsFilterSchema),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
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
      v.object({
        service_id: v.string(),
        application_id: v.string(),
        state: v.string(),
        redirect_uri: v.string(),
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
