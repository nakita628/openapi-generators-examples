import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const vaultRouter = t.router({
  getVaultAuthorizeServiceIdApplicationId: t.procedure
    .input(
      z.object({
        service_id: z.string(),
        application_id: z.string(),
        state: z.string(),
        redirect_uri: z.string(),
        scope: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultCallback: t.procedure
    .input(z.object({ state: z.string(), code: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConnections: t.procedure
    .input(z.object({ api: z.string().exactOptional(), configured: z.boolean().exactOptional() }))
    .output(GetConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(z.object({ service_id: z.string(), unified_api: z.string() }))
    .output(GetConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceId: t.procedure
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
    .output(CreateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultConnectionsUnifiedApiServiceId: t.procedure
    .input(z.object({ service_id: z.string(), unified_api: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConnectionsUnifiedApiServiceId: t.procedure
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
    .output(UpdateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceIdImport: t.procedure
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
    .output(CreateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultConnectionsUnifiedApiServiceIdToken: t.procedure
    .input(z.object({ service_id: z.string(), unified_api: z.string() }))
    .output(GetConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConnectionsUnifiedApiServiceIdResourceConfig: t.procedure
    .input(z.object({ unified_api: z.string(), service_id: z.string(), resource: z.string() }))
    .output(GetConnectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConnectionsUnifiedApiServiceIdResourceConfig: t.procedure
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
    .output(UpdateConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConsumers: t.procedure
    .input(
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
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
    .input(z.object({ consumer_id: z.string() }))
    .output(GetConsumerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultConsumersConsumerId: t.procedure
    .input(z.object({ consumer_id: z.string() }))
    .output(DeleteConsumerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultConsumersConsumerId: t.procedure
    .input(z.object({ consumer_id: z.string(), metadata: ConsumerMetadataSchema.exactOptional() }))
    .output(UpdateConsumerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultConsumersConsumerIdStats: t.procedure
    .input(
      z.object({ consumer_id: z.string(), start_datetime: z.string(), end_datetime: z.string() }),
    )
    .output(ConsumerRequestCountsInDateRangeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultLogs: t.procedure
    .input(
      z.object({
        filter: LogsFilterSchema.exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
      }),
    )
    .output(GetLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultRevokeServiceIdApplicationId: t.procedure
    .input(
      z.object({
        service_id: z.string(),
        application_id: z.string(),
        state: z.string(),
        redirect_uri: z.string(),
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
