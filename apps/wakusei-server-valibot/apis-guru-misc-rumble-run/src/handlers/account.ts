import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  APIKeyOptionsSchema,
  APIKeySchema,
  AgentSchema,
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
  SiteSchema,
  TaskSchema,
  UserInviteOptionsSchema,
  UserOptionsSchema,
  UserSchema,
} from '../components'

export const getAccountAgents = os
  .route({
    method: 'GET',
    path: '/account/agents',
    tags: ['Account'],
    summary: 'Get all agents across all organizations',
    successDescription: 'array of tasks',
  })
  .input(v.object({ search: v.optional(v.string()) }))
  .output(v.array(AgentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountCredentials = os
  .route({
    method: 'GET',
    path: '/account/credentials',
    tags: ['Account'],
    summary: 'Get all account credentials',
    successDescription: 'array of credentials',
  })
  .input(v.object({ search: v.optional(v.string()) }))
  .output(v.array(CredentialSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountCredentials = os
  .route({
    method: 'PUT',
    path: '/account/credentials',
    tags: ['Account'],
    summary: 'Create a new credential',
    successDescription: 'credential details',
  })
  .input(CredentialOptionsSchema)
  .output(CredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountCredentialsCredentialId = os
  .route({
    method: 'GET',
    path: '/account/credentials/{credential_id}',
    tags: ['Account'],
    summary: 'Get credential details',
    successDescription: 'credential details',
  })
  .input(
    v.object({
      credential_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(CredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountCredentialsCredentialId = os
  .route({
    method: 'DELETE',
    path: '/account/credentials/{credential_id}',
    tags: ['Account'],
    summary: 'Remove this credential',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(
    v.object({
      credential_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountEventsJson = os
  .route({
    method: 'GET',
    path: '/account/events.json',
    tags: ['Account'],
    summary: 'System event log as JSON',
    successDescription: 'filtered event results',
  })
  .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
  .output(v.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountEventsJsonl = os
  .route({
    method: 'GET',
    path: '/account/events.jsonl',
    tags: ['Account'],
    summary: 'System event log as JSON line-delimited',
    successDescription: 'filtered event results',
  })
  .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
  .output(v.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountGroups = os
  .route({
    method: 'GET',
    path: '/account/groups',
    tags: ['Account'],
    summary: 'Get all groups',
    successDescription: 'Automatically created',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountGroups = os
  .route({
    method: 'POST',
    path: '/account/groups',
    tags: ['Account'],
    summary: 'Create a new group',
    successDescription: 'Automatically created',
  })
  .input(GroupPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountGroups = os
  .route({
    method: 'PUT',
    path: '/account/groups',
    tags: ['Account'],
    summary: 'Update an existing group',
    successDescription: 'Automatically created',
  })
  .input(GroupPutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/account/groups/{group_id}',
    tags: ['Account'],
    summary: 'Get group details',
    successDescription: 'Automatically created',
  })
  .input(
    v.object({
      group_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/account/groups/{group_id}',
    tags: ['Account'],
    summary: 'Remove this group',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(
    v.object({
      group_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountKeys = os
  .route({
    method: 'GET',
    path: '/account/keys',
    tags: ['Account'],
    summary: 'Get all active API keys',
    successDescription: 'array of keys',
  })
  .output(v.array(APIKeySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountKeys = os
  .route({
    method: 'PUT',
    path: '/account/keys',
    tags: ['Account'],
    summary: 'Create a new key',
    successDescription: 'key details',
  })
  .input(APIKeyOptionsSchema)
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountKeysKeyId = os
  .route({
    method: 'GET',
    path: '/account/keys/{key_id}',
    tags: ['Account'],
    summary: 'Get key details',
    successDescription: 'Automatically created',
  })
  .input(
    v.object({
      key_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/account/keys/{key_id}',
    tags: ['Account'],
    summary: 'Remove this key',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(
    v.object({
      key_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountKeysKeyIdRotate = os
  .route({
    method: 'PATCH',
    path: '/account/keys/{key_id}/rotate',
    tags: ['Account'],
    summary: 'Rotates the key secret',
    successDescription: 'key details',
  })
  .input(
    v.object({
      key_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountLicense = os
  .route({
    method: 'GET',
    path: '/account/license',
    tags: ['Account'],
    summary: 'Get license details',
    successDescription: 'Automatically created',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountOrgs = os
  .route({
    method: 'GET',
    path: '/account/orgs',
    tags: ['Account'],
    summary: 'Get all organization details',
    successDescription: 'array of organizations',
  })
  .input(v.object({ search: v.optional(v.string()) }))
  .output(v.array(OrganizationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountOrgs = os
  .route({
    method: 'PUT',
    path: '/account/orgs',
    tags: ['Account'],
    summary: 'Create a new organization',
    successDescription: 'organization details',
  })
  .input(OrgOptionsSchema)
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountOrgsOrgId = os
  .route({
    method: 'GET',
    path: '/account/orgs/{org_id}',
    tags: ['Account'],
    summary: 'Get organization details',
    successDescription: 'Automatically created',
  })
  .input(
    v.object({
      org_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountOrgsOrgId = os
  .route({
    method: 'DELETE',
    path: '/account/orgs/{org_id}',
    tags: ['Account'],
    summary: 'Remove this organization',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(
    v.object({
      org_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountOrgsOrgId = os
  .route({
    method: 'PATCH',
    path: '/account/orgs/{org_id}',
    tags: ['Account'],
    summary: 'Update organization details',
    successDescription: 'organization details',
  })
  .input(
    v.object({
      org_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['Wobbly Widgets, Inc.'] })),
      ),
      expiration_assets_offline: v.optional(v.pipe(v.string(), v.metadata({ examples: ['365'] }))),
      expiration_assets_stale: v.optional(v.pipe(v.string(), v.metadata({ examples: ['365'] }))),
      expiration_scans: v.optional(v.pipe(v.string(), v.metadata({ examples: ['365'] }))),
      export_token: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['ETXXXXXXXXXXXXXXXX'] })),
      ),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Organization'] }))),
      parent_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
        ),
      ),
      project: v.optional(v.pipe(v.string(), v.metadata({ examples: [false] }))),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountOrgsOrgIdExportToken = os
  .route({
    method: 'DELETE',
    path: '/account/orgs/{org_id}/exportToken',
    tags: ['Account'],
    summary: 'Removes the export token from the specified organization',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(
    v.object({
      org_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountOrgsOrgIdExportTokenRotate = os
  .route({
    method: 'PATCH',
    path: '/account/orgs/{org_id}/exportToken/rotate',
    tags: ['Account'],
    summary: 'Rotates the organization export token and returns the updated organization',
    successDescription: 'organization details',
  })
  .input(
    v.object({
      org_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSites = os
  .route({
    method: 'GET',
    path: '/account/sites',
    tags: ['Account'],
    summary: 'Get all sites details across all organizations',
    successDescription: 'array of sites',
  })
  .input(v.object({ search: v.optional(v.string()) }))
  .output(v.array(SiteSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSsoGroups = os
  .route({
    method: 'GET',
    path: '/account/sso/groups',
    tags: ['Account'],
    summary: 'Get all SSO group mappings',
    successDescription: 'Automatically created',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountSsoGroups = os
  .route({
    method: 'POST',
    path: '/account/sso/groups',
    tags: ['Account'],
    summary: 'Create a new SSO group mapping',
    successDescription: 'Automatically created',
  })
  .input(GroupMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountSsoGroups = os
  .route({
    method: 'PUT',
    path: '/account/sso/groups',
    tags: ['Account'],
    summary: 'Update an existing SSO group mapping',
    successDescription: 'Automatically created',
  })
  .input(GroupMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountSsoGroupsGroupMappingId = os
  .route({
    method: 'GET',
    path: '/account/sso/groups/{group_mapping_id}',
    tags: ['Account'],
    summary: 'Get SSO group mapping details',
    successDescription: 'Automatically created',
  })
  .input(
    v.object({
      group_mapping_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountSsoGroupsGroupMappingId = os
  .route({
    method: 'DELETE',
    path: '/account/sso/groups/{group_mapping_id}',
    tags: ['Account'],
    summary: 'Remove this SSO group mapping',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(
    v.object({
      group_mapping_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountTasks = os
  .route({
    method: 'GET',
    path: '/account/tasks',
    tags: ['Account'],
    summary: 'Get all task details across all organizations (up to 1000)',
    successDescription: 'array of tasks',
  })
  .input(v.object({ search: v.optional(v.string()) }))
  .output(v.array(TaskSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountTasksTemplates = os
  .route({
    method: 'GET',
    path: '/account/tasks/templates',
    tags: ['Account'],
    summary: 'Get all scan templates across all organizations (up to 1000)',
    successDescription: 'array of scan templates',
  })
  .input(v.object({ search: v.optional(v.string()) }))
  .output(v.array(ScanTemplateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountTasksTemplates = os
  .route({
    method: 'POST',
    path: '/account/tasks/templates',
    tags: ['Account'],
    summary: 'Create a new scan template',
    successDescription: 'scan template',
  })
  .input(ScanTemplateOptionsSchema)
  .output(ScanTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountTasksTemplates = os
  .route({
    method: 'PUT',
    path: '/account/tasks/templates',
    tags: ['Account'],
    summary: 'Update scan template',
    successDescription: 'scan template',
  })
  .input(ScanTemplateSchema)
  .output(ScanTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountTasksTemplatesScanTemplateId = os
  .route({
    method: 'GET',
    path: '/account/tasks/templates/{scan_template_id}',
    tags: ['Account'],
    summary: 'Get scan template details',
    successDescription: 'scan template',
  })
  .input(
    v.object({
      scan_template_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ScanTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountTasksTemplatesScanTemplateId = os
  .route({
    method: 'DELETE',
    path: '/account/tasks/templates/{scan_template_id}',
    tags: ['Account'],
    summary: 'Remove scan template',
    successDescription: 'scan template',
  })
  .input(
    v.object({
      scan_template_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ScanTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountUsers = os
  .route({
    method: 'GET',
    path: '/account/users',
    tags: ['Account'],
    summary: 'Get all users',
    successDescription: 'array of users',
  })
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountUsers = os
  .route({
    method: 'PUT',
    path: '/account/users',
    tags: ['Account'],
    summary: 'Create a new user account',
    successDescription: 'key details',
  })
  .input(UserOptionsSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountUsersInvite = os
  .route({
    method: 'PUT',
    path: '/account/users/invite',
    tags: ['Account'],
    summary: 'Create a new user account and send an email invite',
    successDescription: 'key details',
  })
  .input(UserInviteOptionsSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountUsersUserId = os
  .route({
    method: 'GET',
    path: '/account/users/{user_id}',
    tags: ['Account'],
    summary: 'Get user details',
    successDescription: 'Automatically created',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/account/users/{user_id}',
    tags: ['Account'],
    summary: 'Remove this user',
    successStatus: 204,
    successDescription: 'empty response',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/account/users/{user_id}',
    tags: ['Account'],
    summary: "Update a user's details",
    successDescription: 'Automatically created',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      client_admin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['jsmith@example.com'] }))),
      first_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['James'] }))),
      last_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Smith'] }))),
      org_default_role: v.optional(v.pipe(v.string(), v.metadata({ examples: ['admin'] }))),
      org_roles: v.optional(v.any()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountUsersUserIdResetLockout = os
  .route({
    method: 'PATCH',
    path: '/account/users/{user_id}/resetLockout',
    tags: ['Account'],
    summary: "Resets the user's lockout status",
    successDescription: 'Automatically created',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountUsersUserIdResetMFA = os
  .route({
    method: 'PATCH',
    path: '/account/users/{user_id}/resetMFA',
    tags: ['Account'],
    summary: "Resets the user's MFA tokens",
    successDescription: 'Automatically created',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountUsersUserIdResetPassword = os
  .route({
    method: 'PATCH',
    path: '/account/users/{user_id}/resetPassword',
    tags: ['Account'],
    summary: 'Sends the user a password reset email',
    successDescription: 'Automatically created',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
