import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const vaultRouter = t.router({
  getVaultAuthorizeServiceIdApplicationId: t.procedure
    .input(
      v.object({
        service_id: v.string(),
        application_id: v.string(),
        state: v.string(),
        redirect_uri: v.string(),
        scope: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultCallback: t.procedure
    .input(v.object({ state: v.string(), code: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConnections: t.procedure
    .input(v.partial(v.object({ api: v.string(), configured: v.boolean() })))
    .output(GetConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(v.object({ service_id: v.string(), unified_api: v.string() }))
    .output(GetConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceId: t.procedure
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
    .output(CreateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(v.object({ service_id: v.string(), unified_api: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConnectionsUnifiedApiServiceId: t.procedure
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
    .output(UpdateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceIdImport: t.procedure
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
    .output(CreateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceIdToken: t.procedure
    .input(v.object({ service_id: v.string(), unified_api: v.string() }))
    .output(GetConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConnectionsUnifiedApiServiceIdResourceConfig: t.procedure
    .input(v.object({ unified_api: v.string(), service_id: v.string(), resource: v.string() }))
    .output(GetConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConnectionsUnifiedApiServiceIdResourceConfig: t.procedure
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
    .output(UpdateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConsumers: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
      }),
    )
    .output(GetConsumersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConsumers: t.procedure
    .input(ConsumerSchema)
    .output(CreateConsumerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConsumersConsumerId: t.procedure
    .input(v.object({ consumer_id: v.string() }))
    .output(GetConsumerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultConsumersConsumerId: t.procedure
    .input(v.object({ consumer_id: v.string() }))
    .output(DeleteConsumerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConsumersConsumerId: t.procedure
    .input(v.object({ consumer_id: v.string(), metadata: v.optional(ConsumerMetadataSchema) }))
    .output(UpdateConsumerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConsumersConsumerIdStats: t.procedure
    .input(
      v.object({ consumer_id: v.string(), start_datetime: v.string(), end_datetime: v.string() }),
    )
    .output(ConsumerRequestCountsInDateRangeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultLogs: t.procedure
    .input(
      v.object({
        filter: v.optional(LogsFilterSchema),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
      }),
    )
    .output(GetLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultRevokeServiceIdApplicationId: t.procedure
    .input(
      v.object({
        service_id: v.string(),
        application_id: v.string(),
        state: v.string(),
        redirect_uri: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultSessions: t.procedure
    .input(SessionSchema)
    .output(CreateSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
