import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AgentSearchRequestSchema,
  AgentSubListResponseSchema,
  AgentSubResponseSchema,
  AgentSubSchema,
  AgentTypeListResponseSchema,
  AliasListResponseSchema,
  AliasStructSchema,
  AuthProvidersResponseSchema,
  AuthTokenCreateResponseSchema,
  AuthTokenCreateSchema,
  AuthTokenListResponseSchema,
  AuthTokenResponseSchema,
  CallListResponseSchema,
  DashboardElementSchema,
  DashboardListResponseSchema,
  DashboardResponseSchema,
  ExportRequestSchema,
  ExportResponseSchema,
  ExportStatusResponseSchema,
  GlobalSettingListResponseSchema,
  GlobalSettingResponseSchema,
  GlobalSettingUpsertSchema,
  GrafanaDashboardResponseSchema,
  GrafanaFoldersResponseSchema,
  GrafanaStatusResponseSchema,
  HepScriptListResponseSchema,
  HepScriptResponseSchema,
  HepScriptUpsertSchema,
  HepsubListResponseSchema,
  HepsubResponseSchema,
  HepsubSchemaSchema,
  IdResponseSchema,
  ImportResponseSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  LokiLabelsResponseSchema,
  LokiQueryResponseSchema,
  LokiQuerySchema,
  LokiValuesResponseSchema,
  MappingFieldsResponseSchema,
  MappingListResponseSchema,
  MappingResponseSchema,
  MappingSchemaSchema,
  MessageDecodedResponseSchema,
  MessageListResponseSchema,
  MessageResponseSchema,
  ModulesStatusResponseSchema,
  NodeListResponseSchema,
  OAuth2TokenExchangeSchema,
  QosResponseSchema,
  SearchObjectSchema,
  StatisticDbResponseSchema,
  StatisticMeasurementsResponseSchema,
  StatisticMetricsResponseSchema,
  StatisticQuerySchema,
  StatisticResponseSchema,
  StatisticTagsResponseSchema,
  TransactionSessionRequestSchema,
  UserCreateSchema,
  UserListResponseSchema,
  UserProfileResponseSchema,
  UserResponseSchema,
  UserSettingListResponseSchema,
} from './components'

export const contract = {
  postAuthSessions: oc
    .route({
      method: 'POST',
      path: '/auth/sessions',
      tags: ['Auth'],
      summary: 'Create session (login)',
      successStatus: 201,
      successDescription: 'Session created',
    })
    .input(LoginRequestSchema)
    .output(LoginResponseSchema),
  deleteAuthSessionsSessionId: oc
    .route({
      method: 'DELETE',
      path: '/auth/sessions/{sessionId}',
      tags: ['Auth'],
      summary: 'Close session (logout)',
      successStatus: 204,
      successDescription: 'Session closed',
    })
    .input(v.object({ sessionId: v.string() })),
  getAuthProviders: oc
    .route({
      method: 'GET',
      path: '/auth/providers',
      tags: ['Auth'],
      summary: 'List authentication providers',
      successDescription: 'Providers list',
    })
    .output(AuthProvidersResponseSchema),
  getAuthOauth2ProviderRedirect: oc
    .route({
      method: 'GET',
      path: '/auth/oauth2/{provider}/redirect',
      tags: ['Auth'],
      summary: 'OAuth2 redirect',
    })
    .input(v.object({ provider: v.string() })),
  getAuthOauth2ProviderCallback: oc
    .route({
      method: 'GET',
      path: '/auth/oauth2/{provider}/callback',
      tags: ['Auth'],
      summary: 'OAuth2 callback',
    })
    .input(v.object({ provider: v.string() })),
  postAuthOauth2Token: oc
    .route({
      method: 'POST',
      path: '/auth/oauth2/token',
      tags: ['Auth'],
      summary: 'Exchange one-time token for JWT',
      successStatus: 201,
      successDescription: 'Token issued',
    })
    .input(OAuth2TokenExchangeSchema)
    .output(LoginResponseSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'List users',
      successDescription: 'Users',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
        search: v.optional(v.string()),
        'filter[username]': v.optional(v.string()),
        'filter[email]': v.optional(v.string()),
        'filter[user_group]': v.optional(v.string()),
        'filter[enabled]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(UserListResponseSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Users'],
      summary: 'Create user (admin)',
      successStatus: 201,
      successDescription: 'User created',
    })
    .input(UserCreateSchema)
    .output(IdResponseSchema),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{userId}',
      tags: ['Users'],
      summary: 'Get user',
      successDescription: 'User',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(UserResponseSchema),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{userId}',
      tags: ['Users'],
      summary: 'Delete user (admin)',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}',
      tags: ['Users'],
      summary: 'Update user',
      successDescription: 'User updated',
    })
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        partid: v.optional(v.pipe(v.number(), v.integer())),
        email: v.optional(v.string()),
        password: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.description('Display name (users.full_name)'))),
        enabled: v.optional(v.boolean()),
        firstname: v.optional(v.string()),
        lastname: v.optional(v.string()),
        department: v.optional(v.string()),
        user_group: v.optional(v.string()),
      }),
    )
    .output(IdResponseSchema),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['Users'],
      summary: 'Current user profile',
      successDescription: 'Profile',
    })
    .output(UserProfileResponseSchema),
  getMeSettings: oc
    .route({
      method: 'GET',
      path: '/me/settings',
      tags: ['Settings'],
      summary: 'All user settings',
      successDescription: 'Settings',
    })
    .output(UserSettingListResponseSchema),
  putMeSettingsCategory: oc
    .route({
      method: 'PUT',
      path: '/me/settings/{category}',
      tags: ['Settings'],
      summary: 'Create/update settings by category',
      successDescription: 'Updated',
    })
    .input(v.object({ category: v.string(), param: v.string(), data: v.object({}) }))
    .output(IdResponseSchema),
  deleteMeSettingsCategory: oc
    .route({
      method: 'DELETE',
      path: '/me/settings/{category}',
      tags: ['Settings'],
      summary: 'Delete settings by category',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ category: v.string() })),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      tags: ['Transactions'],
      summary: 'Transaction search (simple filters)',
      successDescription: 'Transactions list',
    })
    .input(
      v.object({
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
        'filter[transaction_id]': v.optional(v.string()),
        'filter[src_ip]': v.optional(v.string()),
        'filter[dst_ip]': v.optional(v.string()),
        'filter[protocol]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'filter[method]': v.optional(v.string()),
      }),
    )
    .output(CallListResponseSchema),
  postTransactionsSearch: oc
    .route({
      method: 'POST',
      path: '/transactions/search',
      tags: ['Transactions'],
      summary: 'Advanced transaction search',
      successDescription: 'Transactions list',
    })
    .input(SearchObjectSchema)
    .output(CallListResponseSchema),
  postTransactionsMessages: oc
    .route({
      method: 'POST',
      path: '/transactions/messages',
      tags: ['Transactions'],
      summary: 'Transaction messages',
      successDescription: 'Messages',
    })
    .input(TransactionSessionRequestSchema)
    .output(MessageListResponseSchema),
  getMessagesMessageId: oc
    .route({
      method: 'GET',
      path: '/messages/{messageId}',
      tags: ['Transactions'],
      summary: 'Message by ID',
      successDescription: 'Message',
    })
    .input(v.object({ messageId: v.string() }))
    .output(MessageResponseSchema),
  getMessagesMessageIdDecoded: oc
    .route({
      method: 'GET',
      path: '/messages/{messageId}/decoded',
      tags: ['Transactions'],
      summary: 'Decoded message',
      successDescription: 'Decoded message',
    })
    .input(v.object({ messageId: v.string() }))
    .output(MessageDecodedResponseSchema),
  postTransactionsQos: oc
    .route({
      method: 'POST',
      path: '/transactions/qos',
      tags: ['Transactions'],
      summary: 'Transaction QoS',
      successDescription: 'QoS',
    })
    .input(TransactionSessionRequestSchema)
    .output(QosResponseSchema),
  postExports: oc
    .route({
      method: 'POST',
      path: '/exports',
      tags: ['Exports'],
      summary: 'Create export (PCAP/TEXT)',
      successStatus: 201,
      successDescription: 'Export created',
    })
    .input(ExportRequestSchema)
    .output(ExportResponseSchema),
  getExportsExportId: oc
    .route({
      method: 'GET',
      path: '/exports/{exportId}',
      tags: ['Exports'],
      summary: 'Export status',
      successDescription: 'Status',
    })
    .input(v.object({ exportId: v.string() }))
    .output(ExportStatusResponseSchema),
  getExportsExportIdDownload: oc
    .route({
      method: 'GET',
      path: '/exports/{exportId}/download',
      tags: ['Exports'],
      summary: 'Download export file',
      successDescription: 'Export file (binary)',
    })
    .input(v.object({ exportId: v.string() })),
  postImportsPcap: oc
    .route({
      method: 'POST',
      path: '/imports/pcap',
      tags: ['Imports'],
      summary: 'Import PCAP',
      successStatus: 201,
      successDescription: 'Import completed',
    })
    .output(ImportResponseSchema),
  getDashboards: oc
    .route({
      method: 'GET',
      path: '/dashboards',
      tags: ['Dashboards'],
      summary: 'List dashboards',
      successDescription: 'Dashboards',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(DashboardListResponseSchema),
  postDashboards: oc
    .route({
      method: 'POST',
      path: '/dashboards',
      tags: ['Dashboards'],
      summary: 'Create dashboard',
      successStatus: 201,
    })
    .input(DashboardElementSchema)
    .output(IdResponseSchema),
  getDashboardsDashboardId: oc
    .route({
      method: 'GET',
      path: '/dashboards/{dashboardId}',
      tags: ['Dashboards'],
      summary: 'Get dashboard',
      successDescription: 'Dashboard',
    })
    .input(v.object({ dashboardId: v.string() }))
    .output(DashboardResponseSchema),
  putDashboardsDashboardId: oc
    .route({
      method: 'PUT',
      path: '/dashboards/{dashboardId}',
      tags: ['Dashboards'],
      summary: 'Update dashboard',
      successDescription: 'Updated',
    })
    .input(
      v.object({
        dashboardId: v.string(),
        cssclass: v.optional(v.string()),
        href: v.optional(v.string()),
        id: v.optional(v.string()),
        owner: v.optional(v.string()),
        name: v.optional(v.string()),
        param: v.optional(v.string()),
        shared: v.optional(v.boolean()),
        type: v.optional(v.pipe(v.number(), v.integer())),
        weight: v.optional(v.number()),
      }),
    )
    .output(IdResponseSchema),
  deleteDashboardsDashboardId: oc
    .route({
      method: 'DELETE',
      path: '/dashboards/{dashboardId}',
      tags: ['Dashboards'],
      summary: 'Delete dashboard',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ dashboardId: v.string() })),
  postMeDashboardsReset: oc
    .route({
      method: 'POST',
      path: '/me/dashboards/reset',
      tags: ['Dashboards'],
      summary: 'Reset user dashboards',
      successDescription: 'Reset',
    })
    .output(MessageResponseSchema),
  getMappings: oc
    .route({
      method: 'GET',
      path: '/mappings',
      tags: ['Mappings'],
      summary: 'List mappings',
      successDescription: 'Mappings',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
        'filter[profile]': v.optional(v.string()),
        'filter[hepid]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'filter[hep_alias]': v.optional(v.string()),
      }),
    )
    .output(MappingListResponseSchema),
  postMappings: oc
    .route({
      method: 'POST',
      path: '/mappings',
      tags: ['Mappings'],
      summary: 'Create mapping (admin)',
      successStatus: 201,
    })
    .input(MappingSchemaSchema)
    .output(IdResponseSchema),
  getMappingsMappingId: oc
    .route({
      method: 'GET',
      path: '/mappings/{mappingId}',
      tags: ['Mappings'],
      summary: 'Mapping by ID',
      successDescription: 'Mapping',
    })
    .input(v.object({ mappingId: v.string() }))
    .output(MappingResponseSchema),
  putMappingsMappingId: oc
    .route({
      method: 'PUT',
      path: '/mappings/{mappingId}',
      tags: ['Mappings'],
      summary: 'Update mapping (admin)',
      successDescription: 'Updated',
    })
    .input(
      v.object({
        mappingId: v.string(),
        guid: v.optional(v.string()),
        profile: v.optional(v.string()),
        hepid: v.optional(v.pipe(v.number(), v.integer())),
        hep_alias: v.optional(v.string()),
        partid: v.optional(v.pipe(v.number(), v.integer())),
        version: v.optional(v.pipe(v.number(), v.integer())),
        retention: v.optional(v.pipe(v.number(), v.integer())),
        partition_step: v.optional(v.pipe(v.number(), v.integer())),
        create_index: v.optional(v.object({})),
        create_table: v.optional(v.string()),
        correlation_mapping: v.optional(v.object({})),
        fields_mapping: v.optional(v.object({})),
        fields_settings: v.optional(v.object({})),
        schema_mapping: v.optional(v.object({})),
        schema_settings: v.optional(v.object({})),
      }),
    )
    .output(IdResponseSchema),
  deleteMappingsMappingId: oc
    .route({
      method: 'DELETE',
      path: '/mappings/{mappingId}',
      tags: ['Mappings'],
      summary: 'Delete mapping (admin)',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ mappingId: v.string() })),
  getMappingsFields: oc
    .route({
      method: 'GET',
      path: '/mappings/fields',
      tags: ['Mappings'],
      summary: 'Mapping fields by profile',
      successDescription: 'Fields',
    })
    .input(
      v.object({
        hepid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        profile: v.string(),
      }),
    )
    .output(MappingFieldsResponseSchema),
  getHepsubs: oc
    .route({
      method: 'GET',
      path: '/hepsubs',
      tags: ['Hepsub'],
      summary: 'List HEP subscriptions',
      successDescription: 'HEP subscriptions',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
        'filter[profile]': v.optional(v.string()),
        'filter[hepid]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        'filter[hep_alias]': v.optional(v.string()),
      }),
    )
    .output(HepsubListResponseSchema),
  postHepsubs: oc
    .route({
      method: 'POST',
      path: '/hepsubs',
      tags: ['Hepsub'],
      summary: 'Create HEP subscription (admin)',
      successStatus: 201,
    })
    .input(HepsubSchemaSchema)
    .output(IdResponseSchema),
  getHepsubsHepsubId: oc
    .route({
      method: 'GET',
      path: '/hepsubs/{hepsubId}',
      tags: ['Hepsub'],
      summary: 'HEP subscription by ID',
      successDescription: 'HEP subscription',
    })
    .input(v.object({ hepsubId: v.string() }))
    .output(HepsubResponseSchema),
  putHepsubsHepsubId: oc
    .route({
      method: 'PUT',
      path: '/hepsubs/{hepsubId}',
      tags: ['Hepsub'],
      summary: 'Update HEP subscription (admin)',
      successDescription: 'Updated',
    })
    .input(
      v.object({
        hepsubId: v.string(),
        guid: v.optional(v.string()),
        profile: v.optional(v.string()),
        hepid: v.optional(v.pipe(v.number(), v.integer())),
        hep_alias: v.optional(v.string()),
        version: v.optional(v.pipe(v.number(), v.integer())),
        mapping: v.optional(v.object({})),
      }),
    )
    .output(IdResponseSchema),
  deleteHepsubsHepsubId: oc
    .route({
      method: 'DELETE',
      path: '/hepsubs/{hepsubId}',
      tags: ['Hepsub'],
      summary: 'Delete HEP subscription (admin)',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ hepsubId: v.string() })),
  getAliases: oc
    .route({
      method: 'GET',
      path: '/aliases',
      tags: ['Aliases'],
      summary: 'List aliases',
      successDescription: 'Aliases',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
        'filter[alias]': v.optional(v.string()),
        'filter[ip]': v.optional(v.string()),
        'filter[capture_id]': v.optional(v.string()),
      }),
    )
    .output(AliasListResponseSchema),
  postAliases: oc
    .route({
      method: 'POST',
      path: '/aliases',
      tags: ['Aliases'],
      summary: 'Create alias (admin)',
      successStatus: 201,
    })
    .input(AliasStructSchema)
    .output(IdResponseSchema),
  putAliasesAliasId: oc
    .route({
      method: 'PUT',
      path: '/aliases/{aliasId}',
      tags: ['Aliases'],
      summary: 'Update alias (admin)',
      successDescription: 'Updated',
    })
    .input(
      v.object({
        aliasId: v.string(),
        id: v.optional(v.pipe(v.number(), v.integer())),
        guid: v.optional(v.string()),
        alias: v.optional(v.string()),
        ip: v.optional(v.string()),
        port: v.optional(v.pipe(v.number(), v.integer())),
        mask: v.optional(v.pipe(v.number(), v.integer())),
        capture_id: v.optional(v.string()),
        status: v.optional(v.boolean()),
        custom_image: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional image URL shown with this alias in the UI / enriched rows'),
          ),
        ),
        tag1: v.optional(v.pipe(v.string(), v.description('Free-form tag (e.g. device type)'))),
        tag2: v.optional(v.pipe(v.string(), v.description('Free-form tag (e.g. OS)'))),
        tag3: v.optional(v.string()),
        tag4: v.optional(v.string()),
      }),
    )
    .output(IdResponseSchema),
  deleteAliasesAliasId: oc
    .route({
      method: 'DELETE',
      path: '/aliases/{aliasId}',
      tags: ['Aliases'],
      summary: 'Delete alias (admin)',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ aliasId: v.string() })),
  getIpaliases: oc
    .route({
      method: 'GET',
      path: '/ipaliases',
      tags: ['Aliases'],
      summary: 'List IP aliases',
      successDescription: 'List of IP aliases',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'filter[alias]': v.optional(v.string()),
        'filter[ip]': v.optional(v.string()),
        'filter[capture_id]': v.optional(v.string()),
      }),
    )
    .output(AliasListResponseSchema),
  postIpaliases: oc
    .route({
      method: 'POST',
      path: '/ipaliases',
      tags: ['Aliases'],
      summary: 'Create IP alias (admin)',
      successStatus: 201,
    })
    .input(AliasStructSchema)
    .output(IdResponseSchema),
  putIpaliasesAliasId: oc
    .route({
      method: 'PUT',
      path: '/ipaliases/{aliasId}',
      tags: ['Aliases'],
      summary: 'Update IP alias (admin)',
      successDescription: 'Updated',
    })
    .input(
      v.object({
        aliasId: v.string(),
        id: v.optional(v.pipe(v.number(), v.integer())),
        guid: v.optional(v.string()),
        alias: v.optional(v.string()),
        ip: v.optional(v.string()),
        port: v.optional(v.pipe(v.number(), v.integer())),
        mask: v.optional(v.pipe(v.number(), v.integer())),
        capture_id: v.optional(v.string()),
        status: v.optional(v.boolean()),
        custom_image: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional image URL shown with this alias in the UI / enriched rows'),
          ),
        ),
        tag1: v.optional(v.pipe(v.string(), v.description('Free-form tag (e.g. device type)'))),
        tag2: v.optional(v.pipe(v.string(), v.description('Free-form tag (e.g. OS)'))),
        tag3: v.optional(v.string()),
        tag4: v.optional(v.string()),
      }),
    )
    .output(IdResponseSchema),
  deleteIpaliasesAliasId: oc
    .route({
      method: 'DELETE',
      path: '/ipaliases/{aliasId}',
      tags: ['Aliases'],
      summary: 'Delete IP alias (admin)',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ aliasId: v.string() })),
  getAdvanced: oc
    .route({
      method: 'GET',
      path: '/advanced',
      tags: ['Settings'],
      summary: 'List global settings',
      successDescription: 'List of global settings',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'filter[category]': v.optional(v.string()),
        'filter[param]': v.optional(v.string()),
      }),
    )
    .output(GlobalSettingListResponseSchema),
  postAdvanced: oc
    .route({
      method: 'POST',
      path: '/advanced',
      tags: ['Settings'],
      summary: 'Create global setting (admin)',
      successStatus: 201,
    })
    .input(GlobalSettingUpsertSchema)
    .output(IdResponseSchema),
  getAdvancedGuid: oc
    .route({
      method: 'GET',
      path: '/advanced/{guid}',
      tags: ['Settings'],
      summary: 'Get global setting by GUID',
      successDescription: 'Global setting',
    })
    .input(v.object({ guid: v.string() }))
    .output(GlobalSettingResponseSchema),
  putAdvancedGuid: oc
    .route({
      method: 'PUT',
      path: '/advanced/{guid}',
      tags: ['Settings'],
      summary: 'Update global setting (admin)',
      successDescription: 'Updated',
    })
    .input(
      v.object({
        guid: v.string(),
        partid: v.optional(v.pipe(v.number(), v.integer())),
        category: v.string(),
        param: v.optional(v.string()),
        data: v.optional(v.object({})),
      }),
    )
    .output(IdResponseSchema),
  deleteAdvancedGuid: oc
    .route({
      method: 'DELETE',
      path: '/advanced/{guid}',
      tags: ['Settings'],
      summary: 'Delete global setting (admin)',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ guid: v.string() })),
  getScripts: oc
    .route({
      method: 'GET',
      path: '/scripts',
      tags: ['Settings'],
      summary: 'List HEP scripts',
      successDescription: 'List of HEP scripts',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'filter[profile]': v.optional(v.string()),
        'filter[type]': v.optional(v.string()),
      }),
    )
    .output(HepScriptListResponseSchema),
  postScripts: oc
    .route({
      method: 'POST',
      path: '/scripts',
      tags: ['Settings'],
      summary: 'Create HEP script (admin)',
      successStatus: 201,
    })
    .input(HepScriptUpsertSchema)
    .output(IdResponseSchema),
  getScriptsScriptId: oc
    .route({
      method: 'GET',
      path: '/scripts/{scriptId}',
      tags: ['Settings'],
      summary: 'Get HEP script by ID',
      successDescription: 'HEP script',
    })
    .input(v.object({ scriptId: v.string() }))
    .output(HepScriptResponseSchema),
  putScriptsScriptId: oc
    .route({
      method: 'PUT',
      path: '/scripts/{scriptId}',
      tags: ['Settings'],
      summary: 'Update HEP script (admin)',
      successDescription: 'Updated',
    })
    .input(
      v.object({
        scriptId: v.string(),
        guid: v.optional(v.string()),
        profile: v.optional(v.string()),
        hep_alias: v.optional(v.string()),
        type: v.optional(v.string()),
        hepid: v.optional(v.pipe(v.number(), v.integer())),
        status: v.optional(v.boolean()),
        script: v.optional(v.string()),
      }),
    )
    .output(IdResponseSchema),
  deleteScriptsScriptId: oc
    .route({
      method: 'DELETE',
      path: '/scripts/{scriptId}',
      tags: ['Settings'],
      summary: 'Delete HEP script (admin)',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ scriptId: v.string() })),
  getOpenapiJson: oc
    .route({
      method: 'GET',
      path: '/openapi.json',
      tags: ['System'],
      summary: 'Get OpenAPI specification',
      successDescription: 'OpenAPI 3.0 specification in JSON format',
    })
    .output(v.object({})),
  getAuthTokens: oc
    .route({
      method: 'GET',
      path: '/auth-tokens',
      tags: ['Tokens'],
      summary: 'List auth tokens (admin)',
      successDescription: 'Tokens',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
        'filter[name]': v.optional(v.string()),
        'filter[active]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(AuthTokenListResponseSchema),
  postAuthTokens: oc
    .route({
      method: 'POST',
      path: '/auth-tokens',
      tags: ['Tokens'],
      summary: 'Create auth token (admin)',
      successStatus: 201,
    })
    .input(AuthTokenCreateSchema)
    .output(AuthTokenCreateResponseSchema),
  getAuthTokensTokenId: oc
    .route({
      method: 'GET',
      path: '/auth-tokens/{tokenId}',
      tags: ['Tokens'],
      summary: 'Get auth token (admin)',
      successDescription: 'Token',
    })
    .input(v.object({ tokenId: v.string() }))
    .output(AuthTokenResponseSchema),
  putAuthTokensTokenId: oc
    .route({
      method: 'PUT',
      path: '/auth-tokens/{tokenId}',
      tags: ['Tokens'],
      summary: 'Update auth token (admin)',
      successDescription: 'Updated',
    })
    .input(v.object({ tokenId: v.string() }))
    .output(IdResponseSchema),
  deleteAuthTokensTokenId: oc
    .route({
      method: 'DELETE',
      path: '/auth-tokens/{tokenId}',
      tags: ['Tokens'],
      summary: 'Delete auth token (admin)',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ tokenId: v.string() })),
  getAgentsSubscriptions: oc
    .route({
      method: 'GET',
      path: '/agents/subscriptions',
      tags: ['Agents'],
      summary: 'Agent subscriptions',
      successDescription: 'Subscriptions',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
        'filter[type]': v.optional(v.string()),
        'filter[node]': v.optional(v.string()),
      }),
    )
    .output(AgentSubListResponseSchema),
  postAgentsSubscriptions: oc
    .route({
      method: 'POST',
      path: '/agents/subscriptions',
      tags: ['Agents'],
      summary: 'Create agent subscription (admin)',
      successStatus: 201,
    })
    .input(AgentSubSchema)
    .output(IdResponseSchema),
  getAgentsSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/agents/subscriptions/{subscriptionId}',
      tags: ['Agents'],
      summary: 'Agent subscription by ID',
      successDescription: 'Subscription',
    })
    .input(v.object({ subscriptionId: v.string() }))
    .output(AgentSubResponseSchema),
  putAgentsSubscriptionsSubscriptionId: oc
    .route({
      method: 'PUT',
      path: '/agents/subscriptions/{subscriptionId}',
      tags: ['Agents'],
      summary: 'Update agent subscription (admin)',
      successDescription: 'Updated',
    })
    .input(
      v.object({
        subscriptionId: v.string(),
        uuid: v.optional(v.string()),
        gid: v.optional(v.pipe(v.number(), v.integer())),
        host: v.optional(v.string()),
        port: v.optional(v.pipe(v.number(), v.integer())),
        protocol: v.optional(v.string()),
        path: v.optional(v.string()),
        node: v.optional(v.string()),
        type: v.optional(v.string()),
        ttl: v.optional(v.pipe(v.number(), v.integer())),
        create_date: v.optional(v.string()),
        expire_date: v.optional(v.string()),
        active: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(IdResponseSchema),
  deleteAgentsSubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/agents/subscriptions/{subscriptionId}',
      tags: ['Agents'],
      summary: 'Delete agent subscription (admin)',
      successStatus: 204,
      successDescription: 'Deleted',
    })
    .input(v.object({ subscriptionId: v.string() })),
  getAgentsTypes: oc
    .route({
      method: 'GET',
      path: '/agents/types',
      tags: ['Agents'],
      summary: 'Agent types',
      successDescription: 'Types',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
        search: v.optional(v.string()),
      }),
    )
    .output(AgentTypeListResponseSchema),
  getAgentsTypesType: oc
    .route({
      method: 'GET',
      path: '/agents/types/{type}',
      tags: ['Agents'],
      summary: 'Agent subscriptions by type',
      successDescription: 'Subscriptions',
    })
    .input(
      v.object({
        type: v.string(),
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(AgentSubListResponseSchema),
  postAgentsSearch: oc
    .route({
      method: 'POST',
      path: '/agents/search',
      tags: ['Agents'],
      summary: 'Search subscriptions',
      successDescription: 'Result',
    })
    .input(AgentSearchRequestSchema)
    .output(AgentSubListResponseSchema),
  getDbNodes: oc
    .route({
      method: 'GET',
      path: '/db/nodes',
      tags: ['System'],
      summary: 'DB nodes',
      successDescription: 'Nodes',
    })
    .output(NodeListResponseSchema),
  getModules: oc
    .route({
      method: 'GET',
      path: '/modules',
      tags: ['System'],
      summary: 'Modules status',
      successDescription: 'Status',
    })
    .output(ModulesStatusResponseSchema),
  postStatisticsQuery: oc
    .route({
      method: 'POST',
      path: '/statistics/query',
      tags: ['Statistics'],
      summary: 'Statistics query',
      description:
        'Executes a read-only SQL query for Grafana-style statistics panels.\nEach `rawquery` in the request body is validated before execution (same\nrules as `POST /api/v4/query`): allowed statement types include SELECT,\nWITH, SHOW, DESCRIBE, EXPLAIN, PRAGMA; semicolons and DML/DDL are rejected.\n',
      successDescription: 'Response',
    })
    .input(StatisticQuerySchema)
    .output(StatisticResponseSchema),
  getStatisticsDatabases: oc
    .route({
      method: 'GET',
      path: '/statistics/databases',
      tags: ['Statistics'],
      summary: 'Statistics databases',
      successDescription: 'Databases',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(StatisticDbResponseSchema),
  getStatisticsMeasurements: oc
    .route({
      method: 'GET',
      path: '/statistics/measurements',
      tags: ['Statistics'],
      summary: 'Measurements by DB',
      successDescription: 'Measurements',
    })
    .input(
      v.object({
        db: v.string(),
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(StatisticMeasurementsResponseSchema),
  getStatisticsMetrics: oc
    .route({
      method: 'GET',
      path: '/statistics/metrics',
      tags: ['Statistics'],
      summary: 'Metrics by DB',
      successDescription: 'Metrics',
    })
    .input(
      v.object({
        db: v.string(),
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(StatisticMetricsResponseSchema),
  getStatisticsTags: oc
    .route({
      method: 'GET',
      path: '/statistics/tags',
      tags: ['Statistics'],
      summary: 'Tags by DB',
      successDescription: 'Tags',
    })
    .input(
      v.object({
        db: v.string(),
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(StatisticTagsResponseSchema),
  getLogsLokiLabels: oc
    .route({
      method: 'GET',
      path: '/logs/loki/labels',
      tags: ['Logs'],
      summary: 'Loki labels',
      successDescription: 'Labels',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(LokiLabelsResponseSchema),
  getLogsLokiValues: oc
    .route({
      method: 'GET',
      path: '/logs/loki/values',
      tags: ['Logs'],
      summary: 'Loki values',
      successDescription: 'Values',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(LokiValuesResponseSchema),
  postLogsLokiQuery: oc
    .route({
      method: 'POST',
      path: '/logs/loki/query',
      tags: ['Logs'],
      summary: 'Loki query',
      successDescription: 'Response',
    })
    .input(LokiQuerySchema)
    .output(LokiQueryResponseSchema),
  getIntegrationsGrafanaStatus: oc
    .route({
      method: 'GET',
      path: '/integrations/grafana/status',
      tags: ['Integrations'],
      summary: 'Grafana status',
      successDescription: 'Status',
    })
    .output(GrafanaStatusResponseSchema),
  getIntegrationsGrafanaFolders: oc
    .route({
      method: 'GET',
      path: '/integrations/grafana/folders',
      tags: ['Integrations'],
      summary: 'Grafana folders',
      successDescription: 'Folders',
    })
    .input(
      v.object({
        'page[limit]': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        'page[cursor]': v.optional(v.string()),
        sort: v.optional(v.string()),
      }),
    )
    .output(GrafanaFoldersResponseSchema),
  getIntegrationsGrafanaDashboardsUid: oc
    .route({
      method: 'GET',
      path: '/integrations/grafana/dashboards/{uid}',
      tags: ['Integrations'],
      summary: 'Grafana dashboard by UID',
      successDescription: 'Dashboard',
    })
    .input(v.object({ uid: v.string() }))
    .output(GrafanaDashboardResponseSchema),
  getStreamHep: oc.route({
    method: 'GET',
    path: '/stream/hep',
    tags: ['Stream'],
    summary: 'WebSocket HEP stream',
  }),
}
