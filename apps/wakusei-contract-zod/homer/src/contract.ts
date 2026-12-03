import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ sessionId: z.string() })),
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
    .input(z.object({ provider: z.string() })),
  getAuthOauth2ProviderCallback: oc
    .route({
      method: 'GET',
      path: '/auth/oauth2/{provider}/callback',
      tags: ['Auth'],
      summary: 'OAuth2 callback',
    })
    .input(z.object({ provider: z.string() })),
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
        'filter[username]': z.string().exactOptional(),
        'filter[email]': z.string().exactOptional(),
        'filter[user_group]': z.string().exactOptional(),
        'filter[enabled]': z.stringbool().exactOptional(),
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
    .input(z.object({ userId: z.uuid() }))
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
    .input(z.object({ userId: z.uuid() })),
  patchUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/users/{userId}',
      tags: ['Users'],
      summary: 'Update user',
      successDescription: 'User updated',
    })
    .input(
      z.object({
        userId: z.uuid(),
        partid: z.int().exactOptional(),
        email: z.string().exactOptional(),
        password: z.string().exactOptional(),
        name: z.string().meta({ description: 'Display name (users.full_name)' }).exactOptional(),
        enabled: z.boolean().exactOptional(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        department: z.string().exactOptional(),
        user_group: z.string().exactOptional(),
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
    .input(z.object({ category: z.string(), param: z.string(), data: z.object({}) }))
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
    .input(z.object({ category: z.string() })),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      tags: ['Transactions'],
      summary: 'Transaction search (simple filters)',
      successDescription: 'Transactions list',
    })
    .input(
      z.object({
        from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[transaction_id]': z.string().exactOptional(),
        'filter[src_ip]': z.string().exactOptional(),
        'filter[dst_ip]': z.string().exactOptional(),
        'filter[protocol]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'filter[method]': z.string().exactOptional(),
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
    .input(z.object({ messageId: z.string() }))
    .output(MessageResponseSchema),
  getMessagesMessageIdDecoded: oc
    .route({
      method: 'GET',
      path: '/messages/{messageId}/decoded',
      tags: ['Transactions'],
      summary: 'Decoded message',
      successDescription: 'Decoded message',
    })
    .input(z.object({ messageId: z.string() }))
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
    .input(z.object({ exportId: z.string() }))
    .output(ExportStatusResponseSchema),
  getExportsExportIdDownload: oc
    .route({
      method: 'GET',
      path: '/exports/{exportId}/download',
      tags: ['Exports'],
      summary: 'Download export file',
      successDescription: 'Export file (binary)',
    })
    .input(z.object({ exportId: z.string() })),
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
    .input(z.object({ dashboardId: z.string() }))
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
      z.object({
        dashboardId: z.string(),
        cssclass: z.string().exactOptional(),
        href: z.string().exactOptional(),
        id: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        name: z.string().exactOptional(),
        param: z.string().exactOptional(),
        shared: z.boolean().exactOptional(),
        type: z.int().exactOptional(),
        weight: z.number().exactOptional(),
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
    .input(z.object({ dashboardId: z.string() })),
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[profile]': z.string().exactOptional(),
        'filter[hepid]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'filter[hep_alias]': z.string().exactOptional(),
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
    .input(z.object({ mappingId: z.string() }))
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
      z.object({
        mappingId: z.string(),
        guid: z.string().exactOptional(),
        profile: z.string().exactOptional(),
        hepid: z.int().exactOptional(),
        hep_alias: z.string().exactOptional(),
        partid: z.int().exactOptional(),
        version: z.int().exactOptional(),
        retention: z.int().exactOptional(),
        partition_step: z.int().exactOptional(),
        create_index: z.object({}).exactOptional(),
        create_table: z.string().exactOptional(),
        correlation_mapping: z.object({}).exactOptional(),
        fields_mapping: z.object({}).exactOptional(),
        fields_settings: z.object({}).exactOptional(),
        schema_mapping: z.object({}).exactOptional(),
        schema_settings: z.object({}).exactOptional(),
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
    .input(z.object({ mappingId: z.string() })),
  getMappingsFields: oc
    .route({
      method: 'GET',
      path: '/mappings/fields',
      tags: ['Mappings'],
      summary: 'Mapping fields by profile',
      successDescription: 'Fields',
    })
    .input(
      z.object({
        hepid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        profile: z.string(),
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[profile]': z.string().exactOptional(),
        'filter[hepid]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'filter[hep_alias]': z.string().exactOptional(),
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
    .input(z.object({ hepsubId: z.string() }))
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
      z.object({
        hepsubId: z.string(),
        guid: z.string().exactOptional(),
        profile: z.string().exactOptional(),
        hepid: z.int().exactOptional(),
        hep_alias: z.string().exactOptional(),
        version: z.int().exactOptional(),
        mapping: z.object({}).exactOptional(),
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
    .input(z.object({ hepsubId: z.string() })),
  getAliases: oc
    .route({
      method: 'GET',
      path: '/aliases',
      tags: ['Aliases'],
      summary: 'List aliases',
      successDescription: 'Aliases',
    })
    .input(
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[alias]': z.string().exactOptional(),
        'filter[ip]': z.string().exactOptional(),
        'filter[capture_id]': z.string().exactOptional(),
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
      z.object({
        aliasId: z.string(),
        id: z.int().exactOptional(),
        guid: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        port: z.int().exactOptional(),
        mask: z.int().exactOptional(),
        capture_id: z.string().exactOptional(),
        status: z.boolean().exactOptional(),
        custom_image: z
          .string()
          .meta({
            description: 'Optional image URL shown with this alias in the UI / enriched rows',
          })
          .exactOptional(),
        tag1: z.string().meta({ description: 'Free-form tag (e.g. device type)' }).exactOptional(),
        tag2: z.string().meta({ description: 'Free-form tag (e.g. OS)' }).exactOptional(),
        tag3: z.string().exactOptional(),
        tag4: z.string().exactOptional(),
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
    .input(z.object({ aliasId: z.string() })),
  getIpaliases: oc
    .route({
      method: 'GET',
      path: '/ipaliases',
      tags: ['Aliases'],
      summary: 'List IP aliases',
      successDescription: 'List of IP aliases',
    })
    .input(
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'filter[alias]': z.string().exactOptional(),
        'filter[ip]': z.string().exactOptional(),
        'filter[capture_id]': z.string().exactOptional(),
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
      z.object({
        aliasId: z.string(),
        id: z.int().exactOptional(),
        guid: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        ip: z.string().exactOptional(),
        port: z.int().exactOptional(),
        mask: z.int().exactOptional(),
        capture_id: z.string().exactOptional(),
        status: z.boolean().exactOptional(),
        custom_image: z
          .string()
          .meta({
            description: 'Optional image URL shown with this alias in the UI / enriched rows',
          })
          .exactOptional(),
        tag1: z.string().meta({ description: 'Free-form tag (e.g. device type)' }).exactOptional(),
        tag2: z.string().meta({ description: 'Free-form tag (e.g. OS)' }).exactOptional(),
        tag3: z.string().exactOptional(),
        tag4: z.string().exactOptional(),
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
    .input(z.object({ aliasId: z.string() })),
  getAdvanced: oc
    .route({
      method: 'GET',
      path: '/advanced',
      tags: ['Settings'],
      summary: 'List global settings',
      successDescription: 'List of global settings',
    })
    .input(
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'filter[category]': z.string().exactOptional(),
        'filter[param]': z.string().exactOptional(),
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
    .input(z.object({ guid: z.string() }))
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
      z.object({
        guid: z.string(),
        partid: z.int().exactOptional(),
        category: z.string(),
        param: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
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
    .input(z.object({ guid: z.string() })),
  getScripts: oc
    .route({
      method: 'GET',
      path: '/scripts',
      tags: ['Settings'],
      summary: 'List HEP scripts',
      successDescription: 'List of HEP scripts',
    })
    .input(
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'filter[profile]': z.string().exactOptional(),
        'filter[type]': z.string().exactOptional(),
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
    .input(z.object({ scriptId: z.string() }))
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
      z.object({
        scriptId: z.string(),
        guid: z.string().exactOptional(),
        profile: z.string().exactOptional(),
        hep_alias: z.string().exactOptional(),
        type: z.string().exactOptional(),
        hepid: z.int().exactOptional(),
        status: z.boolean().exactOptional(),
        script: z.string().exactOptional(),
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
    .input(z.object({ scriptId: z.string() })),
  getOpenapiJson: oc
    .route({
      method: 'GET',
      path: '/openapi.json',
      tags: ['System'],
      summary: 'Get OpenAPI specification',
      successDescription: 'OpenAPI 3.0 specification in JSON format',
    })
    .output(z.object({})),
  getAuthTokens: oc
    .route({
      method: 'GET',
      path: '/auth-tokens',
      tags: ['Tokens'],
      summary: 'List auth tokens (admin)',
      successDescription: 'Tokens',
    })
    .input(
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[active]': z.stringbool().exactOptional(),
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
    .input(z.object({ tokenId: z.string() }))
    .output(AuthTokenResponseSchema),
  putAuthTokensTokenId: oc
    .route({
      method: 'PUT',
      path: '/auth-tokens/{tokenId}',
      tags: ['Tokens'],
      summary: 'Update auth token (admin)',
      successDescription: 'Updated',
    })
    .input(z.object({ tokenId: z.string() }))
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
    .input(z.object({ tokenId: z.string() })),
  getAgentsSubscriptions: oc
    .route({
      method: 'GET',
      path: '/agents/subscriptions',
      tags: ['Agents'],
      summary: 'Agent subscriptions',
      successDescription: 'Subscriptions',
    })
    .input(
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[type]': z.string().exactOptional(),
        'filter[node]': z.string().exactOptional(),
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
    .input(z.object({ subscriptionId: z.string() }))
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
      z.object({
        subscriptionId: z.string(),
        uuid: z.string().exactOptional(),
        gid: z.int().exactOptional(),
        host: z.string().exactOptional(),
        port: z.int().exactOptional(),
        protocol: z.string().exactOptional(),
        path: z.string().exactOptional(),
        node: z.string().exactOptional(),
        type: z.string().exactOptional(),
        ttl: z.int().exactOptional(),
        create_date: z.string().exactOptional(),
        expire_date: z.string().exactOptional(),
        active: z.int().exactOptional(),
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
    .input(z.object({ subscriptionId: z.string() })),
  getAgentsTypes: oc
    .route({
      method: 'GET',
      path: '/agents/types',
      tags: ['Agents'],
      summary: 'Agent types',
      successDescription: 'Types',
    })
    .input(
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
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
      z.object({
        type: z.string(),
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
      z.object({
        db: z.string(),
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
      z.object({
        db: z.string(),
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
      z.object({
        db: z.string(),
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
    .input(z.object({ uid: z.string() }))
    .output(GrafanaDashboardResponseSchema),
  getStreamHep: oc.route({
    method: 'GET',
    path: '/stream/hep',
    tags: ['Stream'],
    summary: 'WebSocket HEP stream',
  }),
}
