import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  APIKeySchema,
  AgentSchema,
  AssetSchema,
  AssetTagsWithSearchSchema,
  OrgOptionsSchema,
  OrganizationSchema,
  SearchSchema,
  ServiceSchema,
  SiteOptionsSchema,
  SiteSchema,
  TaskSchema,
  WirelessSchema,
} from '../components'

export const getOrg = os
  .route({
    method: 'GET',
    path: '/org',
    tags: ['Organization'],
    summary: 'Get organization details',
    successDescription: 'organization details',
  })
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrg = os
  .route({
    method: 'PATCH',
    path: '/org',
    tags: ['Organization'],
    summary: 'Update organization details',
    successDescription: 'organization details',
  })
  .input(OrgOptionsSchema)
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgAgents = os
  .route({
    method: 'GET',
    path: '/org/agents',
    tags: ['Organization'],
    summary: 'Get all agents',
    successDescription: 'array of agents',
  })
  .output(type(AgentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgAgentsAgentId = os
  .route({
    method: 'GET',
    path: '/org/agents/{agent_id}',
    tags: ['Organization'],
    summary: 'Get details for a single agent',
    successDescription: 'agent details',
  })
  .input(type({ agent_id: type('string.uuid') }))
  .output(AgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgAgentsAgentId = os
  .route({
    method: 'DELETE',
    path: '/org/agents/{agent_id}',
    tags: ['Organization'],
    summary: 'Remove and uninstall an agent',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(type({ agent_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgAgentsAgentId = os
  .route({
    method: 'PATCH',
    path: '/org/agents/{agent_id}',
    tags: ['Organization'],
    summary: 'Update the site associated with agent',
    successDescription: 'agent details',
  })
  .input(type({ agent_id: type('string.uuid'), site_id: type('string.uuid') }))
  .output(AgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgAgentsAgentIdUpdate = os
  .route({
    method: 'POST',
    path: '/org/agents/{agent_id}/update',
    tags: ['Organization'],
    summary: 'Force an agent to update and restart',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(type({ agent_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgAssets = os
  .route({
    method: 'GET',
    path: '/org/assets',
    tags: ['Organization'],
    summary: 'Get all assets',
    successDescription: 'array of assets',
  })
  .input(type({ 'search?': type('string') }))
  .output(type(AssetSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgAssetsBulkClearTags = os
  .route({
    method: 'POST',
    path: '/org/assets/bulk/clearTags',
    tags: ['Organization'],
    summary: 'Clear all tags across multiple assets based on a search query',
    successDescription: 'status message',
  })
  .input(SearchSchema)
  .output(StatusMessageResponse)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgAssetsBulkTags = os
  .route({
    method: 'PATCH',
    path: '/org/assets/bulk/tags',
    tags: ['Organization'],
    summary: 'Update tags across multiple assets based on a search query',
    successDescription: 'status message',
  })
  .input(AssetTagsWithSearchSchema)
  .output(StatusMessageResponse)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgAssetsTopHwCsv = os
  .route({
    method: 'GET',
    path: '/org/assets/top.hw.csv',
    tags: ['Export'],
    summary: 'Top asset hardware products as CSV',
    successDescription: 'top asset hardware platforms and counts as csv',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgAssetsTopOsCsv = os
  .route({
    method: 'GET',
    path: '/org/assets/top.os.csv',
    tags: ['Export'],
    summary: 'Top asset operating systems as CSV',
    successDescription: 'top operating systems and counts as csv',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgAssetsTopTagsCsv = os
  .route({
    method: 'GET',
    path: '/org/assets/top.tags.csv',
    tags: ['Export'],
    summary: 'Top asset tags as CSV',
    successDescription: 'top asset tags and counts as csv',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgAssetsTopTypesCsv = os
  .route({
    method: 'GET',
    path: '/org/assets/top.types.csv',
    tags: ['Export'],
    summary: 'Top asset types as CSV',
    successDescription: 'top asset types and counts as csv',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgAssetsAssetId = os
  .route({
    method: 'GET',
    path: '/org/assets/{asset_id}',
    tags: ['Organization'],
    summary: 'Get asset details',
    successDescription: 'asset details',
  })
  .input(type({ asset_id: type('string.uuid') }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgAssetsAssetId = os
  .route({
    method: 'DELETE',
    path: '/org/assets/{asset_id}',
    tags: ['Organization'],
    summary: 'Remove an asset',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(type({ asset_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgAssetsAssetIdComments = os
  .route({
    method: 'PATCH',
    path: '/org/assets/{asset_id}/comments',
    tags: ['Organization'],
    summary: 'Update asset comments',
    successDescription: 'asset details',
  })
  .input(type({ asset_id: type('string.uuid'), comments: type('string') }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgAssetsAssetIdTags = os
  .route({
    method: 'PATCH',
    path: '/org/assets/{asset_id}/tags',
    tags: ['Organization'],
    summary: 'Update asset tags',
    successDescription: 'asset details',
  })
  .input(type({ asset_id: type('string.uuid'), tags: type('string') }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgKey = os
  .route({
    method: 'GET',
    path: '/org/key',
    tags: ['Organization'],
    summary: 'Get API key details',
    successDescription: 'api key details',
  })
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgKey = os
  .route({
    method: 'DELETE',
    path: '/org/key',
    tags: ['Organization'],
    summary: 'Remove the current API key',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgKeyRotate = os
  .route({
    method: 'PATCH',
    path: '/org/key/rotate',
    tags: ['Organization'],
    summary: 'Rotate the API key secret and return the updated key',
    successDescription: 'api key details',
  })
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgServices = os
  .route({
    method: 'GET',
    path: '/org/services',
    tags: ['Organization'],
    summary: 'Get all services',
    successDescription: 'array of services',
  })
  .input(type({ 'search?': type('string') }))
  .output(type(ServiceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgServicesSubnetStatsCsv = os
  .route({
    method: 'GET',
    path: '/org/services/subnet.stats.csv',
    tags: ['Export'],
    summary: 'Subnet utilization statistics as as CSV',
    successDescription: 'subnet utilization stats as csv',
  })
  .input(type({ 'mask?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgServicesTopProductsCsv = os
  .route({
    method: 'GET',
    path: '/org/services/top.products.csv',
    tags: ['Export'],
    summary: 'Top service products as CSV',
    successDescription: 'top service products and counts as csv',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgServicesTopProtocolsCsv = os
  .route({
    method: 'GET',
    path: '/org/services/top.protocols.csv',
    tags: ['Export'],
    summary: 'Top service protocols as CSV',
    successDescription: 'top service protocols and counts as csv',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgServicesTopTcpCsv = os
  .route({
    method: 'GET',
    path: '/org/services/top.tcp.csv',
    tags: ['Export'],
    summary: 'Top TCP services as CSV',
    successDescription: 'top TCP services and counts as csv',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgServicesTopUdpCsv = os
  .route({
    method: 'GET',
    path: '/org/services/top.udp.csv',
    tags: ['Export'],
    summary: 'Top UDP services as CSV',
    successDescription: 'top UDP services and counts as csv',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgServicesServiceId = os
  .route({
    method: 'GET',
    path: '/org/services/{service_id}',
    tags: ['Organization'],
    summary: 'Get service details',
    successDescription: 'service details',
  })
  .input(type({ service_id: type('string.uuid') }))
  .output(ServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgServicesServiceId = os
  .route({
    method: 'DELETE',
    path: '/org/services/{service_id}',
    tags: ['Organization'],
    summary: 'Remove a service',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(type({ service_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgSites = os
  .route({
    method: 'GET',
    path: '/org/sites',
    tags: ['Organization'],
    summary: 'Get all sites',
    successDescription: 'array of sites',
  })
  .output(type(SiteSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgSites = os
  .route({
    method: 'PUT',
    path: '/org/sites',
    tags: ['Organization'],
    summary: 'Create a new site',
    successDescription: 'site details',
  })
  .input(SiteOptionsSchema)
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgSitesSiteId = os
  .route({
    method: 'GET',
    path: '/org/sites/{site_id}',
    tags: ['Organization'],
    summary: 'Get site details',
    successDescription: 'site details',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgSitesSiteId = os
  .route({
    method: 'DELETE',
    path: '/org/sites/{site_id}',
    tags: ['Organization'],
    summary: 'Remove a site and associated assets',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(type({ site_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgSitesSiteId = os
  .route({
    method: 'PATCH',
    path: '/org/sites/{site_id}',
    tags: ['Organization'],
    summary: 'Update a site definition',
    successDescription: 'site details',
  })
  .input(
    type({
      site_id: type('string.uuid'),
      'description?': type('string'),
      'excludes?': type('string'),
      name: type('string'),
      'scope?': type('string'),
    }),
  )
  .output(SiteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgSitesSiteIdImport = os
  .route({
    method: 'PUT',
    path: '/org/sites/{site_id}/import',
    tags: ['Organization'],
    summary: 'Import a scan data file into a site',
    successDescription: 'import task',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgSitesSiteIdImportNessus = os
  .route({
    method: 'PUT',
    path: '/org/sites/{site_id}/import/nessus',
    tags: ['Organization'],
    summary: 'Import a Nessus scan data file into a site',
    successDescription: 'import task',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrgSitesSiteIdScan = os
  .route({
    method: 'PUT',
    path: '/org/sites/{site_id}/scan',
    tags: ['Organization'],
    summary: 'Create a scan task for a given site',
    successDescription: 'a created scan task',
  })
  .input(type({ site_id: type('string.uuid') }))
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgTasks = os
  .route({
    method: 'GET',
    path: '/org/tasks',
    tags: ['Organization'],
    summary: 'Get all tasks (last 1000)',
    successDescription: 'array of tasks',
  })
  .input(type({ 'status?': type('string'), 'search?': type('string') }))
  .output(type(TaskSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgTasksTaskId = os
  .route({
    method: 'GET',
    path: '/org/tasks/{task_id}',
    tags: ['Organization'],
    summary: 'Get task details',
    successDescription: 'task details',
  })
  .input(type({ task_id: type('string.uuid') }))
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrgTasksTaskId = os
  .route({
    method: 'PATCH',
    path: '/org/tasks/{task_id}',
    tags: ['Organization'],
    summary: 'Update task parameters',
    successDescription: 'task details',
  })
  .input(
    type({
      task_id: type('string.uuid'),
      'agent_id?': type('string.uuid'),
      'client_id?': type('string.uuid'),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'created_by?': type('string.email'),
      'created_by_user_id?': type('string.uuid'),
      'cruncher_id?': type('string.uuid'),
      'description?': type('string'),
      'error?': type('string'),
      'hidden?': type('boolean'),
      id: type('string.uuid'),
      'name?': type('string'),
      'organization_id?': type('string.uuid'),
      'params?': type({ '[string]': 'string' }),
      'parent_id?': type('string.uuid'),
      'recur?': type('boolean'),
      'recur_frequency?': type('string'),
      'recur_last?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'recur_last_task_id?': type('string.uuid'),
      'recur_next?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'site_id?': type('string.uuid'),
      'start_time?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'stats?': type('unknown'),
      'status?': type('string'),
      'template_id?': type('string.uuid'),
      'type?': type('string'),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgTasksTaskIdChanges = os
  .route({
    method: 'GET',
    path: '/org/tasks/{task_id}/changes',
    tags: ['Organization'],
    summary: 'Returns a temporary task change report data url',
    successDescription: 'Automatically created',
  })
  .input(type({ task_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgTasksTaskIdData = os
  .route({
    method: 'GET',
    path: '/org/tasks/{task_id}/data',
    tags: ['Organization'],
    summary: 'Returns a temporary task scan data url',
    successDescription: 'Automatically created',
  })
  .input(type({ task_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgTasksTaskIdHide = os
  .route({
    method: 'POST',
    path: '/org/tasks/{task_id}/hide',
    tags: ['Organization'],
    summary: 'Signal that a completed task should be hidden',
    successDescription: 'Automatically created',
  })
  .input(type({ task_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgTasksTaskIdLog = os
  .route({
    method: 'GET',
    path: '/org/tasks/{task_id}/log',
    tags: ['Organization'],
    summary: 'Returns a temporary task log data url',
    successDescription: 'Automatically created',
  })
  .input(type({ task_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrgTasksTaskIdStop = os
  .route({
    method: 'POST',
    path: '/org/tasks/{task_id}/stop',
    tags: ['Organization'],
    summary:
      'Signal that a task should be stopped or canceledThis will also remove recurring and scheduled tasks',
    successDescription: 'Automatically created',
  })
  .input(type({ task_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgWireless = os
  .route({
    method: 'GET',
    path: '/org/wireless',
    tags: ['Organization'],
    summary: 'Get all wireless LANs',
    successDescription: 'array of wireless LANs',
  })
  .input(type({ 'search?': type('string') }))
  .output(type(WirelessSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrgWirelessWirelessId = os
  .route({
    method: 'GET',
    path: '/org/wireless/{wireless_id}',
    tags: ['Organization'],
    summary: 'Get wireless LAN details',
    successDescription: 'wireless details',
  })
  .input(type({ wireless_id: type('string.uuid') }))
  .output(WirelessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrgWirelessWirelessId = os
  .route({
    method: 'DELETE',
    path: '/org/wireless/{wireless_id}',
    tags: ['Organization'],
    summary: 'Remove a wireless LAN',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(type({ wireless_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
