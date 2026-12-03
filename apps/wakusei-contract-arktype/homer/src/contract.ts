import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ sessionId: type('string') })),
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
    .input(type({ provider: type('string') })),
  getAuthOauth2ProviderCallback: oc
    .route({
      method: 'GET',
      path: '/auth/oauth2/{provider}/callback',
      tags: ['Auth'],
      summary: 'OAuth2 callback',
    })
    .input(type({ provider: type('string') })),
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
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
        'search?': type('string'),
        'filter[username]?': type('string'),
        'filter[email]?': type('string'),
        'filter[user_group]?': type('string'),
        'filter[enabled]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ userId: type('string.uuid') }))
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
    .input(type({ userId: type('string.uuid') })),
  patchUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}',
      tags: ['Users'],
      summary: 'Update user',
      successDescription: 'User updated',
    })
    .input(
      type({
        userId: type('string.uuid'),
        'partid?': type('number.integer'),
        'email?': type('string'),
        'password?': type('string'),
        'name?': type('string').describe('Display name (users.full_name)'),
        'enabled?': type('boolean'),
        'firstname?': type('string'),
        'lastname?': type('string'),
        'department?': type('string'),
        'user_group?': type('string'),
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
    .input(type({ category: type('string'), param: type('string'), data: type({}) }))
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
    .input(type({ category: type('string') })),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      tags: ['Transactions'],
      summary: 'Transaction search (simple filters)',
      successDescription: 'Transactions list',
    })
    .input(
      type({
        'from?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'to?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
        'filter[transaction_id]?': type('string'),
        'filter[src_ip]?': type('string'),
        'filter[dst_ip]?': type('string'),
        'filter[protocol]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[method]?': type('string'),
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
    .input(type({ messageId: type('string') }))
    .output(MessageResponseSchema),
  getMessagesMessageIdDecoded: oc
    .route({
      method: 'GET',
      path: '/messages/{messageId}/decoded',
      tags: ['Transactions'],
      summary: 'Decoded message',
      successDescription: 'Decoded message',
    })
    .input(type({ messageId: type('string') }))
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
    .input(type({ exportId: type('string') }))
    .output(ExportStatusResponseSchema),
  getExportsExportIdDownload: oc
    .route({
      method: 'GET',
      path: '/exports/{exportId}/download',
      tags: ['Exports'],
      summary: 'Download export file',
      successDescription: 'Export file (binary)',
    })
    .input(type({ exportId: type('string') })),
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
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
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
    .input(type({ dashboardId: type('string') }))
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
      type({
        dashboardId: type('string'),
        'cssclass?': type('string'),
        'href?': type('string'),
        'id?': type('string'),
        'owner?': type('string'),
        'name?': type('string'),
        'param?': type('string'),
        'shared?': type('boolean'),
        'type?': type('number.integer'),
        'weight?': type('number'),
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
    .input(type({ dashboardId: type('string') })),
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
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
        'filter[profile]?': type('string'),
        'filter[hepid]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[hep_alias]?': type('string'),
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
    .input(type({ mappingId: type('string') }))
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
      type({
        mappingId: type('string'),
        'guid?': type('string'),
        'profile?': type('string'),
        'hepid?': type('number.integer'),
        'hep_alias?': type('string'),
        'partid?': type('number.integer'),
        'version?': type('number.integer'),
        'retention?': type('number.integer'),
        'partition_step?': type('number.integer'),
        'create_index?': type({}),
        'create_table?': type('string'),
        'correlation_mapping?': type({}),
        'fields_mapping?': type({}),
        'fields_settings?': type({}),
        'schema_mapping?': type({}),
        'schema_settings?': type({}),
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
    .input(type({ mappingId: type('string') })),
  getMappingsFields: oc
    .route({
      method: 'GET',
      path: '/mappings/fields',
      tags: ['Mappings'],
      summary: 'Mapping fields by profile',
      successDescription: 'Fields',
    })
    .input(
      type({
        hepid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        profile: type('string'),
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
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
        'filter[profile]?': type('string'),
        'filter[hepid]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[hep_alias]?': type('string'),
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
    .input(type({ hepsubId: type('string') }))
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
      type({
        hepsubId: type('string'),
        'guid?': type('string'),
        'profile?': type('string'),
        'hepid?': type('number.integer'),
        'hep_alias?': type('string'),
        'version?': type('number.integer'),
        'mapping?': type({}),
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
    .input(type({ hepsubId: type('string') })),
  getAliases: oc
    .route({
      method: 'GET',
      path: '/aliases',
      tags: ['Aliases'],
      summary: 'List aliases',
      successDescription: 'Aliases',
    })
    .input(
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
        'filter[alias]?': type('string'),
        'filter[ip]?': type('string'),
        'filter[capture_id]?': type('string'),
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
      type({
        aliasId: type('string'),
        'id?': type('number.integer'),
        'guid?': type('string'),
        'alias?': type('string'),
        'ip?': type('string'),
        'port?': type('number.integer'),
        'mask?': type('number.integer'),
        'capture_id?': type('string'),
        'status?': type('boolean'),
        'custom_image?': type('string').describe(
          'Optional image URL shown with this alias in the UI / enriched rows',
        ),
        'tag1?': type('string').describe('Free-form tag (e.g. device type)'),
        'tag2?': type('string').describe('Free-form tag (e.g. OS)'),
        'tag3?': type('string'),
        'tag4?': type('string'),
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
    .input(type({ aliasId: type('string') })),
  getIpaliases: oc
    .route({
      method: 'GET',
      path: '/ipaliases',
      tags: ['Aliases'],
      summary: 'List IP aliases',
      successDescription: 'List of IP aliases',
    })
    .input(
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'filter[alias]?': type('string'),
        'filter[ip]?': type('string'),
        'filter[capture_id]?': type('string'),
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
      type({
        aliasId: type('string'),
        'id?': type('number.integer'),
        'guid?': type('string'),
        'alias?': type('string'),
        'ip?': type('string'),
        'port?': type('number.integer'),
        'mask?': type('number.integer'),
        'capture_id?': type('string'),
        'status?': type('boolean'),
        'custom_image?': type('string').describe(
          'Optional image URL shown with this alias in the UI / enriched rows',
        ),
        'tag1?': type('string').describe('Free-form tag (e.g. device type)'),
        'tag2?': type('string').describe('Free-form tag (e.g. OS)'),
        'tag3?': type('string'),
        'tag4?': type('string'),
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
    .input(type({ aliasId: type('string') })),
  getAdvanced: oc
    .route({
      method: 'GET',
      path: '/advanced',
      tags: ['Settings'],
      summary: 'List global settings',
      successDescription: 'List of global settings',
    })
    .input(
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'filter[category]?': type('string'),
        'filter[param]?': type('string'),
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
    .input(type({ guid: type('string') }))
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
      type({
        guid: type('string'),
        'partid?': type('number.integer'),
        category: type('string'),
        'param?': type('string'),
        'data?': type({}),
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
    .input(type({ guid: type('string') })),
  getScripts: oc
    .route({
      method: 'GET',
      path: '/scripts',
      tags: ['Settings'],
      summary: 'List HEP scripts',
      successDescription: 'List of HEP scripts',
    })
    .input(
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'filter[profile]?': type('string'),
        'filter[type]?': type('string'),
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
    .input(type({ scriptId: type('string') }))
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
      type({
        scriptId: type('string'),
        'guid?': type('string'),
        'profile?': type('string'),
        'hep_alias?': type('string'),
        'type?': type('string'),
        'hepid?': type('number.integer'),
        'status?': type('boolean'),
        'script?': type('string'),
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
    .input(type({ scriptId: type('string') })),
  getOpenapiJson: oc
    .route({
      method: 'GET',
      path: '/openapi.json',
      tags: ['System'],
      summary: 'Get OpenAPI specification',
      successDescription: 'OpenAPI 3.0 specification in JSON format',
    })
    .output(type({})),
  getAuthTokens: oc
    .route({
      method: 'GET',
      path: '/auth-tokens',
      tags: ['Tokens'],
      summary: 'List auth tokens (admin)',
      successDescription: 'Tokens',
    })
    .input(
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
        'filter[name]?': type('string'),
        'filter[active]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ tokenId: type('string') }))
    .output(AuthTokenResponseSchema),
  putAuthTokensTokenId: oc
    .route({
      method: 'PUT',
      path: '/auth-tokens/{tokenId}',
      tags: ['Tokens'],
      summary: 'Update auth token (admin)',
      successDescription: 'Updated',
    })
    .input(type({ tokenId: type('string') }))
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
    .input(type({ tokenId: type('string') })),
  getAgentsSubscriptions: oc
    .route({
      method: 'GET',
      path: '/agents/subscriptions',
      tags: ['Agents'],
      summary: 'Agent subscriptions',
      successDescription: 'Subscriptions',
    })
    .input(
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
        'filter[type]?': type('string'),
        'filter[node]?': type('string'),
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
    .input(type({ subscriptionId: type('string') }))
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
      type({
        subscriptionId: type('string'),
        'uuid?': type('string'),
        'gid?': type('number.integer'),
        'host?': type('string'),
        'port?': type('number.integer'),
        'protocol?': type('string'),
        'path?': type('string'),
        'node?': type('string'),
        'type?': type('string'),
        'ttl?': type('number.integer'),
        'create_date?': type('string'),
        'expire_date?': type('string'),
        'active?': type('number.integer'),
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
    .input(type({ subscriptionId: type('string') })),
  getAgentsTypes: oc
    .route({
      method: 'GET',
      path: '/agents/types',
      tags: ['Agents'],
      summary: 'Agent types',
      successDescription: 'Types',
    })
    .input(
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
        'search?': type('string'),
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
      type({
        type: type('string'),
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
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
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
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
      type({
        db: type('string'),
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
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
      type({
        db: type('string'),
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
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
      type({
        db: type('string'),
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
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
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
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
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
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
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': type('string'),
        'sort?': type('string'),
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
    .input(type({ uid: type('string') }))
    .output(GrafanaDashboardResponseSchema),
  getStreamHep: oc.route({
    method: 'GET',
    path: '/stream/hep',
    tags: ['Stream'],
    summary: 'WebSocket HEP stream',
  }),
}
