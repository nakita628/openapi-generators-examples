import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  APIKeyOptionsSchema,
  APIKeySchema,
  AgentSchema,
  AssetSchema,
  AssetServiceNowSchema,
  AssetTagsWithSearchSchema,
  AssetsWithCheckpointSchema,
  ComponentVersionSchema,
  CredentialOptionsSchema,
  CredentialSchema,
  EventSchema,
  GroupMappingSchema,
  GroupPostSchema,
  GroupPutSchema,
  OrgOptionsSchema,
  OrganizationSchema,
  ScanTemplateOptionsSchema,
  ScanTemplateSchema,
  SearchSchema,
  ServiceSchema,
  SiteOptionsSchema,
  SiteSchema,
  TaskSchema,
  UserInviteOptionsSchema,
  UserOptionsSchema,
  UserSchema,
  WirelessSchema,
} from './components'

export const contract = {
  getAccountAgents: oc
    .route({
      method: 'GET',
      path: '/account/agents',
      tags: ['Account'],
      summary: 'Get all agents across all organizations',
      successDescription: 'array of tasks',
    })
    .input(type({ 'search?': type('string') }))
    .output(type(AgentSchema).array()),
  getAccountCredentials: oc
    .route({
      method: 'GET',
      path: '/account/credentials',
      tags: ['Account'],
      summary: 'Get all account credentials',
      successDescription: 'array of credentials',
    })
    .input(type({ 'search?': type('string') }))
    .output(type(CredentialSchema).array()),
  putAccountCredentials: oc
    .route({
      method: 'PUT',
      path: '/account/credentials',
      tags: ['Account'],
      summary: 'Create a new credential',
      successDescription: 'credential details',
    })
    .input(CredentialOptionsSchema)
    .output(CredentialSchema),
  getAccountCredentialsCredentialId: oc
    .route({
      method: 'GET',
      path: '/account/credentials/{credential_id}',
      tags: ['Account'],
      summary: 'Get credential details',
      successDescription: 'credential details',
    })
    .input(type({ credential_id: type('string.uuid') }))
    .output(CredentialSchema),
  deleteAccountCredentialsCredentialId: oc
    .route({
      method: 'DELETE',
      path: '/account/credentials/{credential_id}',
      tags: ['Account'],
      summary: 'Remove this credential',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ credential_id: type('string.uuid') })),
  getAccountEventsJson: oc
    .route({
      method: 'GET',
      path: '/account/events.json',
      tags: ['Account'],
      summary: 'System event log as JSON',
      successDescription: 'filtered event results',
    })
    .input(type({ 'search?': type('string'), 'fields?': type('string') }))
    .output(type(EventSchema).array()),
  getAccountEventsJsonl: oc
    .route({
      method: 'GET',
      path: '/account/events.jsonl',
      tags: ['Account'],
      summary: 'System event log as JSON line-delimited',
      successDescription: 'filtered event results',
    })
    .input(type({ 'search?': type('string'), 'fields?': type('string') }))
    .output(type(EventSchema).array()),
  getAccountGroups: oc.route({
    method: 'GET',
    path: '/account/groups',
    tags: ['Account'],
    summary: 'Get all groups',
    successDescription: 'Automatically created',
  }),
  postAccountGroups: oc
    .route({
      method: 'POST',
      path: '/account/groups',
      tags: ['Account'],
      summary: 'Create a new group',
      successDescription: 'Automatically created',
    })
    .input(GroupPostSchema),
  putAccountGroups: oc
    .route({
      method: 'PUT',
      path: '/account/groups',
      tags: ['Account'],
      summary: 'Update an existing group',
      successDescription: 'Automatically created',
    })
    .input(GroupPutSchema),
  getAccountGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/account/groups/{group_id}',
      tags: ['Account'],
      summary: 'Get group details',
      successDescription: 'Automatically created',
    })
    .input(type({ group_id: type('string.uuid') })),
  deleteAccountGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/account/groups/{group_id}',
      tags: ['Account'],
      summary: 'Remove this group',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ group_id: type('string.uuid') })),
  getAccountKeys: oc
    .route({
      method: 'GET',
      path: '/account/keys',
      tags: ['Account'],
      summary: 'Get all active API keys',
      successDescription: 'array of keys',
    })
    .output(type(APIKeySchema).array()),
  putAccountKeys: oc
    .route({
      method: 'PUT',
      path: '/account/keys',
      tags: ['Account'],
      summary: 'Create a new key',
      successDescription: 'key details',
    })
    .input(APIKeyOptionsSchema)
    .output(APIKeySchema),
  getAccountKeysKeyId: oc
    .route({
      method: 'GET',
      path: '/account/keys/{key_id}',
      tags: ['Account'],
      summary: 'Get key details',
      successDescription: 'Automatically created',
    })
    .input(type({ key_id: type('string.uuid') })),
  deleteAccountKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/account/keys/{key_id}',
      tags: ['Account'],
      summary: 'Remove this key',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ key_id: type('string.uuid') })),
  patchAccountKeysKeyIdRotate: oc
    .route({
      method: 'PATCH',
      path: '/account/keys/{key_id}/rotate',
      tags: ['Account'],
      summary: 'Rotates the key secret',
      successDescription: 'key details',
    })
    .input(type({ key_id: type('string.uuid') }))
    .output(APIKeySchema),
  getAccountLicense: oc.route({
    method: 'GET',
    path: '/account/license',
    tags: ['Account'],
    summary: 'Get license details',
    successDescription: 'Automatically created',
  }),
  getAccountOrgs: oc
    .route({
      method: 'GET',
      path: '/account/orgs',
      tags: ['Account'],
      summary: 'Get all organization details',
      successDescription: 'array of organizations',
    })
    .input(type({ 'search?': type('string') }))
    .output(type(OrganizationSchema).array()),
  putAccountOrgs: oc
    .route({
      method: 'PUT',
      path: '/account/orgs',
      tags: ['Account'],
      summary: 'Create a new organization',
      successDescription: 'organization details',
    })
    .input(OrgOptionsSchema)
    .output(OrganizationSchema),
  getAccountOrgsOrgId: oc
    .route({
      method: 'GET',
      path: '/account/orgs/{org_id}',
      tags: ['Account'],
      summary: 'Get organization details',
      successDescription: 'Automatically created',
    })
    .input(type({ org_id: type('string.uuid') })),
  deleteAccountOrgsOrgId: oc
    .route({
      method: 'DELETE',
      path: '/account/orgs/{org_id}',
      tags: ['Account'],
      summary: 'Remove this organization',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ org_id: type('string.uuid') })),
  patchAccountOrgsOrgId: oc
    .route({
      method: 'PATCH',
      path: '/account/orgs/{org_id}',
      tags: ['Account'],
      summary: 'Update organization details',
      successDescription: 'organization details',
    })
    .input(
      type({
        org_id: type('string.uuid'),
        'description?': type('string'),
        'expiration_assets_offline?': type('string'),
        'expiration_assets_stale?': type('string'),
        'expiration_scans?': type('string'),
        'export_token?': type('string'),
        'name?': type('string'),
        'parent_id?': type('string.uuid'),
        'project?': type('string'),
      }),
    )
    .output(OrganizationSchema),
  deleteAccountOrgsOrgIdExportToken: oc
    .route({
      method: 'DELETE',
      path: '/account/orgs/{org_id}/exportToken',
      tags: ['Account'],
      summary: 'Removes the export token from the specified organization',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ org_id: type('string.uuid') })),
  patchAccountOrgsOrgIdExportTokenRotate: oc
    .route({
      method: 'PATCH',
      path: '/account/orgs/{org_id}/exportToken/rotate',
      tags: ['Account'],
      summary: 'Rotates the organization export token and returns the updated organization',
      successDescription: 'organization details',
    })
    .input(type({ org_id: type('string.uuid') }))
    .output(OrganizationSchema),
  getAccountSites: oc
    .route({
      method: 'GET',
      path: '/account/sites',
      tags: ['Account'],
      summary: 'Get all sites details across all organizations',
      successDescription: 'array of sites',
    })
    .input(type({ 'search?': type('string') }))
    .output(type(SiteSchema).array()),
  getAccountSsoGroups: oc.route({
    method: 'GET',
    path: '/account/sso/groups',
    tags: ['Account'],
    summary: 'Get all SSO group mappings',
    successDescription: 'Automatically created',
  }),
  postAccountSsoGroups: oc
    .route({
      method: 'POST',
      path: '/account/sso/groups',
      tags: ['Account'],
      summary: 'Create a new SSO group mapping',
      successDescription: 'Automatically created',
    })
    .input(GroupMappingSchema),
  putAccountSsoGroups: oc
    .route({
      method: 'PUT',
      path: '/account/sso/groups',
      tags: ['Account'],
      summary: 'Update an existing SSO group mapping',
      successDescription: 'Automatically created',
    })
    .input(GroupMappingSchema),
  getAccountSsoGroupsGroupMappingId: oc
    .route({
      method: 'GET',
      path: '/account/sso/groups/{group_mapping_id}',
      tags: ['Account'],
      summary: 'Get SSO group mapping details',
      successDescription: 'Automatically created',
    })
    .input(type({ group_mapping_id: type('string.uuid') })),
  deleteAccountSsoGroupsGroupMappingId: oc
    .route({
      method: 'DELETE',
      path: '/account/sso/groups/{group_mapping_id}',
      tags: ['Account'],
      summary: 'Remove this SSO group mapping',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ group_mapping_id: type('string.uuid') })),
  getAccountTasks: oc
    .route({
      method: 'GET',
      path: '/account/tasks',
      tags: ['Account'],
      summary: 'Get all task details across all organizations (up to 1000)',
      successDescription: 'array of tasks',
    })
    .input(type({ 'search?': type('string') }))
    .output(type(TaskSchema).array()),
  getAccountTasksTemplates: oc
    .route({
      method: 'GET',
      path: '/account/tasks/templates',
      tags: ['Account'],
      summary: 'Get all scan templates across all organizations (up to 1000)',
      successDescription: 'array of scan templates',
    })
    .input(type({ 'search?': type('string') }))
    .output(type(ScanTemplateSchema).array()),
  postAccountTasksTemplates: oc
    .route({
      method: 'POST',
      path: '/account/tasks/templates',
      tags: ['Account'],
      summary: 'Create a new scan template',
      successDescription: 'scan template',
    })
    .input(ScanTemplateOptionsSchema)
    .output(ScanTemplateSchema),
  putAccountTasksTemplates: oc
    .route({
      method: 'PUT',
      path: '/account/tasks/templates',
      tags: ['Account'],
      summary: 'Update scan template',
      successDescription: 'scan template',
    })
    .input(ScanTemplateSchema)
    .output(ScanTemplateSchema),
  getAccountTasksTemplatesScanTemplateId: oc
    .route({
      method: 'GET',
      path: '/account/tasks/templates/{scan_template_id}',
      tags: ['Account'],
      summary: 'Get scan template details',
      successDescription: 'scan template',
    })
    .input(type({ scan_template_id: type('string.uuid') }))
    .output(ScanTemplateSchema),
  deleteAccountTasksTemplatesScanTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/account/tasks/templates/{scan_template_id}',
      tags: ['Account'],
      summary: 'Remove scan template',
      successDescription: 'scan template',
    })
    .input(type({ scan_template_id: type('string.uuid') }))
    .output(ScanTemplateSchema),
  getAccountUsers: oc
    .route({
      method: 'GET',
      path: '/account/users',
      tags: ['Account'],
      summary: 'Get all users',
      successDescription: 'array of users',
    })
    .output(type(UserSchema).array()),
  putAccountUsers: oc
    .route({
      method: 'PUT',
      path: '/account/users',
      tags: ['Account'],
      summary: 'Create a new user account',
      successDescription: 'key details',
    })
    .input(UserOptionsSchema)
    .output(UserSchema),
  putAccountUsersInvite: oc
    .route({
      method: 'PUT',
      path: '/account/users/invite',
      tags: ['Account'],
      summary: 'Create a new user account and send an email invite',
      successDescription: 'key details',
    })
    .input(UserInviteOptionsSchema)
    .output(UserSchema),
  getAccountUsersUserId: oc
    .route({
      method: 'GET',
      path: '/account/users/{user_id}',
      tags: ['Account'],
      summary: 'Get user details',
      successDescription: 'Automatically created',
    })
    .input(type({ user_id: type('string.uuid') })),
  deleteAccountUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/account/users/{user_id}',
      tags: ['Account'],
      summary: 'Remove this user',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ user_id: type('string.uuid') })),
  patchAccountUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/account/users/{user_id}',
      tags: ['Account'],
      summary: "Update a user's details",
      successDescription: 'Automatically created',
    })
    .input(
      type({
        user_id: type('string.uuid'),
        'client_admin?': type('boolean'),
        'email?': type('string'),
        'first_name?': type('string'),
        'last_name?': type('string'),
        'org_default_role?': type('string'),
        'org_roles?': type('unknown'),
      }),
    ),
  patchAccountUsersUserIdResetLockout: oc
    .route({
      method: 'PATCH',
      path: '/account/users/{user_id}/resetLockout',
      tags: ['Account'],
      summary: "Resets the user's lockout status",
      successDescription: 'Automatically created',
    })
    .input(type({ user_id: type('string.uuid') })),
  patchAccountUsersUserIdResetMFA: oc
    .route({
      method: 'PATCH',
      path: '/account/users/{user_id}/resetMFA',
      tags: ['Account'],
      summary: "Resets the user's MFA tokens",
      successDescription: 'Automatically created',
    })
    .input(type({ user_id: type('string.uuid') })),
  patchAccountUsersUserIdResetPassword: oc
    .route({
      method: 'PATCH',
      path: '/account/users/{user_id}/resetPassword',
      tags: ['Account'],
      summary: 'Sends the user a password reset email',
      successDescription: 'Automatically created',
    })
    .input(type({ user_id: type('string.uuid') })),
  getExportOrgAssetsCiscoCsv: oc
    .route({
      method: 'GET',
      path: '/export/org/assets.cisco.csv',
      tags: ['Cisco SNTC'],
      summary: 'Cisco serial number and model name export for Cisco Smart Net Total Care Service.',
      successDescription: 'filtered asset results',
    })
    .input(type({ 'search?': type('string') })),
  getExportOrgAssetsCsv: oc
    .route({
      method: 'GET',
      path: '/export/org/assets.csv',
      tags: ['Export'],
      summary: 'Asset inventory as CSV',
      successDescription: 'filtered asset results',
    })
    .input(type({ 'search?': type('string') })),
  getExportOrgAssetsJson: oc
    .route({
      method: 'GET',
      path: '/export/org/assets.json',
      tags: ['Export'],
      summary: 'Exports the asset inventory',
      successDescription: 'filtered asset results',
    })
    .input(type({ 'search?': type('string'), 'fields?': type('string') }))
    .output(type(AssetSchema).array()),
  getExportOrgAssetsJsonl: oc
    .route({
      method: 'GET',
      path: '/export/org/assets.jsonl',
      tags: ['Export'],
      summary: 'Asset inventory as JSON line-delimited',
      successDescription: 'filtered asset results',
    })
    .input(type({ 'search?': type('string'), 'fields?': type('string') }))
    .output(type('File')),
  getExportOrgAssetsNmapXml: oc
    .route({
      method: 'GET',
      path: '/export/org/assets.nmap.xml',
      tags: ['Export'],
      summary: 'Asset inventory as Nmap-style XML',
      successDescription: 'filtered asset results',
    })
    .input(type({ 'search?': type('string') })),
  getExportOrgAssetsServicenowCsv: oc.route({
    method: 'GET',
    path: '/export/org/assets.servicenow.csv',
    tags: ['ServiceNow'],
    summary: 'Export an asset inventory as CSV for ServiceNow integration',
    successDescription: 'asset export',
  }),
  getExportOrgAssetsServicenowJson: oc
    .route({
      method: 'GET',
      path: '/export/org/assets.servicenow.json',
      tags: ['ServiceNow'],
      summary: 'Exports the asset inventory as JSON',
      successDescription: 'filtered asset results',
    })
    .output(type(AssetServiceNowSchema).array()),
  getExportOrgAssetsSyncCreatedAssetsJson: oc
    .route({
      method: 'GET',
      path: '/export/org/assets/sync/created/assets.json',
      tags: ['Splunk'],
      summary:
        'Exports the asset inventory in a sync-friendly manner using created_at as a checkpoint. Requires the Splunk entitlement.',
      successDescription: 'filtered asset results with a checkpoint wrapper',
    })
    .input(
      type({
        'search?': type('string'),
        'fields?': type('string'),
        'since?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AssetsWithCheckpointSchema),
  getExportOrgAssetsSyncUpdatedAssetsJson: oc
    .route({
      method: 'GET',
      path: '/export/org/assets/sync/updated/assets.json',
      tags: ['Splunk'],
      summary:
        'Exports the asset inventory in a sync-friendly manner using updated_at as a checkpoint. Requires the Splunk entitlement.',
      successDescription: 'filtered asset results with a checkpoint wrapper',
    })
    .input(
      type({
        'search?': type('string'),
        'fields?': type('string'),
        'since?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AssetsWithCheckpointSchema),
  getExportOrgServicesCsv: oc
    .route({
      method: 'GET',
      path: '/export/org/services.csv',
      tags: ['Export'],
      summary: 'Service inventory as CSV',
      successDescription: 'filtered service results',
    })
    .input(type({ 'search?': type('string') })),
  getExportOrgServicesJson: oc
    .route({
      method: 'GET',
      path: '/export/org/services.json',
      tags: ['Export'],
      summary: 'Service inventory as JSON',
      successDescription: 'filtered service results',
    })
    .input(type({ 'search?': type('string'), 'fields?': type('string') }))
    .output(type(ServiceSchema).array()),
  getExportOrgServicesJsonl: oc
    .route({
      method: 'GET',
      path: '/export/org/services.jsonl',
      tags: ['Export'],
      summary: 'Service inventory as JSON line-delimited',
      successDescription: 'filtered service results',
    })
    .input(type({ 'search?': type('string'), 'fields?': type('string') }))
    .output(type('File')),
  getExportOrgServicesServicenowCsv: oc.route({
    method: 'GET',
    path: '/export/org/services.servicenow.csv',
    tags: ['ServiceNow'],
    summary: 'Export a service inventory as CSV for ServiceNow integration',
    successDescription: 'services export',
  }),
  getExportOrgSitesCsv: oc.route({
    method: 'GET',
    path: '/export/org/sites.csv',
    tags: ['Export'],
    summary: 'Site list as CSV',
    successDescription: 'all sites',
  }),
  getExportOrgSitesJson: oc
    .route({
      method: 'GET',
      path: '/export/org/sites.json',
      tags: ['Export'],
      summary: 'Export all sites',
      successDescription: 'all sites',
    })
    .input(type({ 'search?': type('string'), 'fields?': type('string') }))
    .output(type(SiteSchema).array()),
  getExportOrgSitesJsonl: oc
    .route({
      method: 'GET',
      path: '/export/org/sites.jsonl',
      tags: ['Export'],
      summary: 'Site list as JSON line-delimited',
      successDescription: 'all sites',
    })
    .input(type({ 'search?': type('string'), 'fields?': type('string') }))
    .output(type('File')),
  getExportOrgWirelessCsv: oc
    .route({
      method: 'GET',
      path: '/export/org/wireless.csv',
      tags: ['Export'],
      summary: 'Wireless inventory as CSV',
      successDescription: 'filtered wireless results',
    })
    .input(type({ 'search?': type('string') })),
  getExportOrgWirelessJson: oc
    .route({
      method: 'GET',
      path: '/export/org/wireless.json',
      tags: ['Export'],
      summary: 'Wireless inventory as JSON',
      successDescription: 'filtered wireless results',
    })
    .input(type({ 'search?': type('string'), 'fields?': type('string') }))
    .output(type(WirelessSchema).array()),
  getExportOrgWirelessJsonl: oc
    .route({
      method: 'GET',
      path: '/export/org/wireless.jsonl',
      tags: ['Export'],
      summary: 'Wireless inventory as JSON line-delimited',
      successDescription: 'filtered wireless results',
    })
    .input(type({ 'search?': type('string'), 'fields?': type('string') }))
    .output(type('File')),
  getOrg: oc
    .route({
      method: 'GET',
      path: '/org',
      tags: ['Organization'],
      summary: 'Get organization details',
      successDescription: 'organization details',
    })
    .output(OrganizationSchema),
  patchOrg: oc
    .route({
      method: 'PATCH',
      path: '/org',
      tags: ['Organization'],
      summary: 'Update organization details',
      successDescription: 'organization details',
    })
    .input(OrgOptionsSchema)
    .output(OrganizationSchema),
  getOrgAgents: oc
    .route({
      method: 'GET',
      path: '/org/agents',
      tags: ['Organization'],
      summary: 'Get all agents',
      successDescription: 'array of agents',
    })
    .output(type(AgentSchema).array()),
  getOrgAgentsAgentId: oc
    .route({
      method: 'GET',
      path: '/org/agents/{agent_id}',
      tags: ['Organization'],
      summary: 'Get details for a single agent',
      successDescription: 'agent details',
    })
    .input(type({ agent_id: type('string.uuid') }))
    .output(AgentSchema),
  deleteOrgAgentsAgentId: oc
    .route({
      method: 'DELETE',
      path: '/org/agents/{agent_id}',
      tags: ['Organization'],
      summary: 'Remove and uninstall an agent',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ agent_id: type('string.uuid') })),
  patchOrgAgentsAgentId: oc
    .route({
      method: 'PATCH',
      path: '/org/agents/{agent_id}',
      tags: ['Organization'],
      summary: 'Update the site associated with agent',
      successDescription: 'agent details',
    })
    .input(type({ agent_id: type('string.uuid'), site_id: type('string.uuid') }))
    .output(AgentSchema),
  postOrgAgentsAgentIdUpdate: oc
    .route({
      method: 'POST',
      path: '/org/agents/{agent_id}/update',
      tags: ['Organization'],
      summary: 'Force an agent to update and restart',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ agent_id: type('string.uuid') })),
  getOrgAssets: oc
    .route({
      method: 'GET',
      path: '/org/assets',
      tags: ['Organization'],
      summary: 'Get all assets',
      successDescription: 'array of assets',
    })
    .input(type({ 'search?': type('string') }))
    .output(type(AssetSchema).array()),
  postOrgAssetsBulkClearTags: oc
    .route({
      method: 'POST',
      path: '/org/assets/bulk/clearTags',
      tags: ['Organization'],
      summary: 'Clear all tags across multiple assets based on a search query',
      successDescription: 'status message',
    })
    .input(SearchSchema)
    .output(StatusMessageResponse),
  patchOrgAssetsBulkTags: oc
    .route({
      method: 'PATCH',
      path: '/org/assets/bulk/tags',
      tags: ['Organization'],
      summary: 'Update tags across multiple assets based on a search query',
      successDescription: 'status message',
    })
    .input(AssetTagsWithSearchSchema)
    .output(StatusMessageResponse),
  getOrgAssetsTopHwCsv: oc.route({
    method: 'GET',
    path: '/org/assets/top.hw.csv',
    tags: ['Export'],
    summary: 'Top asset hardware products as CSV',
    successDescription: 'top asset hardware platforms and counts as csv',
  }),
  getOrgAssetsTopOsCsv: oc.route({
    method: 'GET',
    path: '/org/assets/top.os.csv',
    tags: ['Export'],
    summary: 'Top asset operating systems as CSV',
    successDescription: 'top operating systems and counts as csv',
  }),
  getOrgAssetsTopTagsCsv: oc.route({
    method: 'GET',
    path: '/org/assets/top.tags.csv',
    tags: ['Export'],
    summary: 'Top asset tags as CSV',
    successDescription: 'top asset tags and counts as csv',
  }),
  getOrgAssetsTopTypesCsv: oc.route({
    method: 'GET',
    path: '/org/assets/top.types.csv',
    tags: ['Export'],
    summary: 'Top asset types as CSV',
    successDescription: 'top asset types and counts as csv',
  }),
  getOrgAssetsAssetId: oc
    .route({
      method: 'GET',
      path: '/org/assets/{asset_id}',
      tags: ['Organization'],
      summary: 'Get asset details',
      successDescription: 'asset details',
    })
    .input(type({ asset_id: type('string.uuid') }))
    .output(AssetSchema),
  deleteOrgAssetsAssetId: oc
    .route({
      method: 'DELETE',
      path: '/org/assets/{asset_id}',
      tags: ['Organization'],
      summary: 'Remove an asset',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ asset_id: type('string.uuid') })),
  patchOrgAssetsAssetIdComments: oc
    .route({
      method: 'PATCH',
      path: '/org/assets/{asset_id}/comments',
      tags: ['Organization'],
      summary: 'Update asset comments',
      successDescription: 'asset details',
    })
    .input(type({ asset_id: type('string.uuid'), comments: type('string') }))
    .output(AssetSchema),
  patchOrgAssetsAssetIdTags: oc
    .route({
      method: 'PATCH',
      path: '/org/assets/{asset_id}/tags',
      tags: ['Organization'],
      summary: 'Update asset tags',
      successDescription: 'asset details',
    })
    .input(type({ asset_id: type('string.uuid'), tags: type('string') }))
    .output(AssetSchema),
  getOrgKey: oc
    .route({
      method: 'GET',
      path: '/org/key',
      tags: ['Organization'],
      summary: 'Get API key details',
      successDescription: 'api key details',
    })
    .output(APIKeySchema),
  deleteOrgKey: oc.route({
    method: 'DELETE',
    path: '/org/key',
    tags: ['Organization'],
    summary: 'Remove the current API key',
    successStatus: 204,
    successDescription: 'empty response',
  }),
  patchOrgKeyRotate: oc
    .route({
      method: 'PATCH',
      path: '/org/key/rotate',
      tags: ['Organization'],
      summary: 'Rotate the API key secret and return the updated key',
      successDescription: 'api key details',
    })
    .output(APIKeySchema),
  getOrgServices: oc
    .route({
      method: 'GET',
      path: '/org/services',
      tags: ['Organization'],
      summary: 'Get all services',
      successDescription: 'array of services',
    })
    .input(type({ 'search?': type('string') }))
    .output(type(ServiceSchema).array()),
  getOrgServicesSubnetStatsCsv: oc
    .route({
      method: 'GET',
      path: '/org/services/subnet.stats.csv',
      tags: ['Export'],
      summary: 'Subnet utilization statistics as as CSV',
      successDescription: 'subnet utilization stats as csv',
    })
    .input(type({ 'mask?': type('string') })),
  getOrgServicesTopProductsCsv: oc.route({
    method: 'GET',
    path: '/org/services/top.products.csv',
    tags: ['Export'],
    summary: 'Top service products as CSV',
    successDescription: 'top service products and counts as csv',
  }),
  getOrgServicesTopProtocolsCsv: oc.route({
    method: 'GET',
    path: '/org/services/top.protocols.csv',
    tags: ['Export'],
    summary: 'Top service protocols as CSV',
    successDescription: 'top service protocols and counts as csv',
  }),
  getOrgServicesTopTcpCsv: oc.route({
    method: 'GET',
    path: '/org/services/top.tcp.csv',
    tags: ['Export'],
    summary: 'Top TCP services as CSV',
    successDescription: 'top TCP services and counts as csv',
  }),
  getOrgServicesTopUdpCsv: oc.route({
    method: 'GET',
    path: '/org/services/top.udp.csv',
    tags: ['Export'],
    summary: 'Top UDP services as CSV',
    successDescription: 'top UDP services and counts as csv',
  }),
  getOrgServicesServiceId: oc
    .route({
      method: 'GET',
      path: '/org/services/{service_id}',
      tags: ['Organization'],
      summary: 'Get service details',
      successDescription: 'service details',
    })
    .input(type({ service_id: type('string.uuid') }))
    .output(ServiceSchema),
  deleteOrgServicesServiceId: oc
    .route({
      method: 'DELETE',
      path: '/org/services/{service_id}',
      tags: ['Organization'],
      summary: 'Remove a service',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ service_id: type('string.uuid') })),
  getOrgSites: oc
    .route({
      method: 'GET',
      path: '/org/sites',
      tags: ['Organization'],
      summary: 'Get all sites',
      successDescription: 'array of sites',
    })
    .output(type(SiteSchema).array()),
  putOrgSites: oc
    .route({
      method: 'PUT',
      path: '/org/sites',
      tags: ['Organization'],
      summary: 'Create a new site',
      successDescription: 'site details',
    })
    .input(SiteOptionsSchema)
    .output(SiteSchema),
  getOrgSitesSiteId: oc
    .route({
      method: 'GET',
      path: '/org/sites/{site_id}',
      tags: ['Organization'],
      summary: 'Get site details',
      successDescription: 'site details',
    })
    .input(type({ site_id: type('string.uuid') }))
    .output(SiteSchema),
  deleteOrgSitesSiteId: oc
    .route({
      method: 'DELETE',
      path: '/org/sites/{site_id}',
      tags: ['Organization'],
      summary: 'Remove a site and associated assets',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ site_id: type('string.uuid') })),
  patchOrgSitesSiteId: oc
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
    .output(SiteSchema),
  putOrgSitesSiteIdImport: oc
    .route({
      method: 'PUT',
      path: '/org/sites/{site_id}/import',
      tags: ['Organization'],
      summary: 'Import a scan data file into a site',
      successDescription: 'import task',
    })
    .input(type({ site_id: type('string.uuid') }))
    .output(TaskSchema),
  putOrgSitesSiteIdImportNessus: oc
    .route({
      method: 'PUT',
      path: '/org/sites/{site_id}/import/nessus',
      tags: ['Organization'],
      summary: 'Import a Nessus scan data file into a site',
      successDescription: 'import task',
    })
    .input(type({ site_id: type('string.uuid') }))
    .output(TaskSchema),
  putOrgSitesSiteIdScan: oc
    .route({
      method: 'PUT',
      path: '/org/sites/{site_id}/scan',
      tags: ['Organization'],
      summary: 'Create a scan task for a given site',
      successDescription: 'a created scan task',
    })
    .input(type({ site_id: type('string.uuid') }))
    .output(TaskSchema),
  getOrgTasks: oc
    .route({
      method: 'GET',
      path: '/org/tasks',
      tags: ['Organization'],
      summary: 'Get all tasks (last 1000)',
      successDescription: 'array of tasks',
    })
    .input(type({ 'status?': type('string'), 'search?': type('string') }))
    .output(type(TaskSchema).array()),
  getOrgTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/org/tasks/{task_id}',
      tags: ['Organization'],
      summary: 'Get task details',
      successDescription: 'task details',
    })
    .input(type({ task_id: type('string.uuid') }))
    .output(TaskSchema),
  patchOrgTasksTaskId: oc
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
    .output(TaskSchema),
  getOrgTasksTaskIdChanges: oc
    .route({
      method: 'GET',
      path: '/org/tasks/{task_id}/changes',
      tags: ['Organization'],
      summary: 'Returns a temporary task change report data url',
      successDescription: 'Automatically created',
    })
    .input(type({ task_id: type('string.uuid') })),
  getOrgTasksTaskIdData: oc
    .route({
      method: 'GET',
      path: '/org/tasks/{task_id}/data',
      tags: ['Organization'],
      summary: 'Returns a temporary task scan data url',
      successDescription: 'Automatically created',
    })
    .input(type({ task_id: type('string.uuid') })),
  postOrgTasksTaskIdHide: oc
    .route({
      method: 'POST',
      path: '/org/tasks/{task_id}/hide',
      tags: ['Organization'],
      summary: 'Signal that a completed task should be hidden',
      successDescription: 'Automatically created',
    })
    .input(type({ task_id: type('string.uuid') })),
  getOrgTasksTaskIdLog: oc
    .route({
      method: 'GET',
      path: '/org/tasks/{task_id}/log',
      tags: ['Organization'],
      summary: 'Returns a temporary task log data url',
      successDescription: 'Automatically created',
    })
    .input(type({ task_id: type('string.uuid') })),
  postOrgTasksTaskIdStop: oc
    .route({
      method: 'POST',
      path: '/org/tasks/{task_id}/stop',
      tags: ['Organization'],
      summary:
        'Signal that a task should be stopped or canceledThis will also remove recurring and scheduled tasks',
      successDescription: 'Automatically created',
    })
    .input(type({ task_id: type('string.uuid') })),
  getOrgWireless: oc
    .route({
      method: 'GET',
      path: '/org/wireless',
      tags: ['Organization'],
      summary: 'Get all wireless LANs',
      successDescription: 'array of wireless LANs',
    })
    .input(type({ 'search?': type('string') }))
    .output(type(WirelessSchema).array()),
  getOrgWirelessWirelessId: oc
    .route({
      method: 'GET',
      path: '/org/wireless/{wireless_id}',
      tags: ['Organization'],
      summary: 'Get wireless LAN details',
      successDescription: 'wireless details',
    })
    .input(type({ wireless_id: type('string.uuid') }))
    .output(WirelessSchema),
  deleteOrgWirelessWirelessId: oc
    .route({
      method: 'DELETE',
      path: '/org/wireless/{wireless_id}',
      tags: ['Organization'],
      summary: 'Remove a wireless LAN',
      successStatus: 204,
      successDescription: 'empty response',
    })
    .input(type({ wireless_id: type('string.uuid') })),
  getReleasesAgentVersion: oc
    .route({
      method: 'GET',
      path: '/releases/agent/version',
      tags: ['Public'],
      summary: 'Returns latest agent version',
      successDescription: 'component version',
    })
    .output(ComponentVersionSchema),
  getReleasesPlatformVersion: oc
    .route({
      method: 'GET',
      path: '/releases/platform/version',
      tags: ['Public'],
      summary: 'Returns latest platform version',
      successDescription: 'component version',
    })
    .output(ComponentVersionSchema),
  getReleasesScannerVersion: oc
    .route({
      method: 'GET',
      path: '/releases/scanner/version',
      tags: ['Public'],
      summary: 'Returns latest scanner version',
      successDescription: 'component version',
    })
    .output(ComponentVersionSchema),
}
