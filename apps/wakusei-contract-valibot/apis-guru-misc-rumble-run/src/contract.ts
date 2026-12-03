import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(AgentSchema)),
  getAccountCredentials: oc
    .route({
      method: 'GET',
      path: '/account/credentials',
      tags: ['Account'],
      summary: 'Get all account credentials',
      successDescription: 'array of credentials',
    })
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(CredentialSchema)),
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
    .input(
      v.object({
        credential_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getAccountEventsJson: oc
    .route({
      method: 'GET',
      path: '/account/events.json',
      tags: ['Account'],
      summary: 'System event log as JSON',
      successDescription: 'filtered event results',
    })
    .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
    .output(v.array(EventSchema)),
  getAccountEventsJsonl: oc
    .route({
      method: 'GET',
      path: '/account/events.jsonl',
      tags: ['Account'],
      summary: 'System event log as JSON line-delimited',
      successDescription: 'filtered event results',
    })
    .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
    .output(v.array(EventSchema)),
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
    .input(
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteAccountGroupsGroupId: oc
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
    ),
  getAccountKeys: oc
    .route({
      method: 'GET',
      path: '/account/keys',
      tags: ['Account'],
      summary: 'Get all active API keys',
      successDescription: 'array of keys',
    })
    .output(v.array(APIKeySchema)),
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
    .input(
      v.object({
        key_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteAccountKeysKeyId: oc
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
    ),
  patchAccountKeysKeyIdRotate: oc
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
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(OrganizationSchema)),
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
    .input(
      v.object({
        org_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteAccountOrgsOrgId: oc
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
    ),
  patchAccountOrgsOrgId: oc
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
        expiration_assets_offline: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['365'] })),
        ),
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
    .input(
      v.object({
        org_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchAccountOrgsOrgIdExportTokenRotate: oc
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
    .output(OrganizationSchema),
  getAccountSites: oc
    .route({
      method: 'GET',
      path: '/account/sites',
      tags: ['Account'],
      summary: 'Get all sites details across all organizations',
      successDescription: 'array of sites',
    })
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(SiteSchema)),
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
    .input(
      v.object({
        group_mapping_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteAccountSsoGroupsGroupMappingId: oc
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
    ),
  getAccountTasks: oc
    .route({
      method: 'GET',
      path: '/account/tasks',
      tags: ['Account'],
      summary: 'Get all task details across all organizations (up to 1000)',
      successDescription: 'array of tasks',
    })
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(TaskSchema)),
  getAccountTasksTemplates: oc
    .route({
      method: 'GET',
      path: '/account/tasks/templates',
      tags: ['Account'],
      summary: 'Get all scan templates across all organizations (up to 1000)',
      successDescription: 'array of scan templates',
    })
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(ScanTemplateSchema)),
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
    .output(ScanTemplateSchema),
  deleteAccountTasksTemplatesScanTemplateId: oc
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
    .output(ScanTemplateSchema),
  getAccountUsers: oc
    .route({
      method: 'GET',
      path: '/account/users',
      tags: ['Account'],
      summary: 'Get all users',
      successDescription: 'array of users',
    })
    .output(v.array(UserSchema)),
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
    .input(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  deleteAccountUsersUserId: oc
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
    ),
  patchAccountUsersUserId: oc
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
    ),
  patchAccountUsersUserIdResetLockout: oc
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
    ),
  patchAccountUsersUserIdResetMFA: oc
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
    ),
  patchAccountUsersUserIdResetPassword: oc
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
    ),
  getExportOrgAssetsCiscoCsv: oc
    .route({
      method: 'GET',
      path: '/export/org/assets.cisco.csv',
      tags: ['Cisco SNTC'],
      summary: 'Cisco serial number and model name export for Cisco Smart Net Total Care Service.',
      successDescription: 'filtered asset results',
    })
    .input(v.object({ search: v.optional(v.string()) })),
  getExportOrgAssetsCsv: oc
    .route({
      method: 'GET',
      path: '/export/org/assets.csv',
      tags: ['Export'],
      summary: 'Asset inventory as CSV',
      successDescription: 'filtered asset results',
    })
    .input(v.object({ search: v.optional(v.string()) })),
  getExportOrgAssetsJson: oc
    .route({
      method: 'GET',
      path: '/export/org/assets.json',
      tags: ['Export'],
      summary: 'Exports the asset inventory',
      successDescription: 'filtered asset results',
    })
    .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
    .output(v.array(AssetSchema)),
  getExportOrgAssetsJsonl: oc
    .route({
      method: 'GET',
      path: '/export/org/assets.jsonl',
      tags: ['Export'],
      summary: 'Asset inventory as JSON line-delimited',
      successDescription: 'filtered asset results',
    })
    .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
    .output(v.file()),
  getExportOrgAssetsNmapXml: oc
    .route({
      method: 'GET',
      path: '/export/org/assets.nmap.xml',
      tags: ['Export'],
      summary: 'Asset inventory as Nmap-style XML',
      successDescription: 'filtered asset results',
    })
    .input(v.object({ search: v.optional(v.string()) })),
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
    .output(v.array(AssetServiceNowSchema)),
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
      v.object({
        search: v.optional(v.string()),
        fields: v.optional(v.string()),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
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
      v.object({
        search: v.optional(v.string()),
        fields: v.optional(v.string()),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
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
    .input(v.object({ search: v.optional(v.string()) })),
  getExportOrgServicesJson: oc
    .route({
      method: 'GET',
      path: '/export/org/services.json',
      tags: ['Export'],
      summary: 'Service inventory as JSON',
      successDescription: 'filtered service results',
    })
    .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
    .output(v.array(ServiceSchema)),
  getExportOrgServicesJsonl: oc
    .route({
      method: 'GET',
      path: '/export/org/services.jsonl',
      tags: ['Export'],
      summary: 'Service inventory as JSON line-delimited',
      successDescription: 'filtered service results',
    })
    .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
    .output(v.file()),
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
    .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
    .output(v.array(SiteSchema)),
  getExportOrgSitesJsonl: oc
    .route({
      method: 'GET',
      path: '/export/org/sites.jsonl',
      tags: ['Export'],
      summary: 'Site list as JSON line-delimited',
      successDescription: 'all sites',
    })
    .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
    .output(v.file()),
  getExportOrgWirelessCsv: oc
    .route({
      method: 'GET',
      path: '/export/org/wireless.csv',
      tags: ['Export'],
      summary: 'Wireless inventory as CSV',
      successDescription: 'filtered wireless results',
    })
    .input(v.object({ search: v.optional(v.string()) })),
  getExportOrgWirelessJson: oc
    .route({
      method: 'GET',
      path: '/export/org/wireless.json',
      tags: ['Export'],
      summary: 'Wireless inventory as JSON',
      successDescription: 'filtered wireless results',
    })
    .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
    .output(v.array(WirelessSchema)),
  getExportOrgWirelessJsonl: oc
    .route({
      method: 'GET',
      path: '/export/org/wireless.jsonl',
      tags: ['Export'],
      summary: 'Wireless inventory as JSON line-delimited',
      successDescription: 'filtered wireless results',
    })
    .input(v.object({ search: v.optional(v.string()), fields: v.optional(v.string()) }))
    .output(v.file()),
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
    .output(v.array(AgentSchema)),
  getOrgAgentsAgentId: oc
    .route({
      method: 'GET',
      path: '/org/agents/{agent_id}',
      tags: ['Organization'],
      summary: 'Get details for a single agent',
      successDescription: 'agent details',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchOrgAgentsAgentId: oc
    .route({
      method: 'PATCH',
      path: '/org/agents/{agent_id}',
      tags: ['Organization'],
      summary: 'Update the site associated with agent',
      successDescription: 'agent details',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        site_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
        ),
      }),
    )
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
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getOrgAssets: oc
    .route({
      method: 'GET',
      path: '/org/assets',
      tags: ['Organization'],
      summary: 'Get all assets',
      successDescription: 'array of assets',
    })
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(AssetSchema)),
  postOrgAssetsBulkClearTags: oc
    .route({
      method: 'POST',
      path: '/org/assets/bulk/clearTags',
      tags: ['Organization'],
      summary: 'Clear all tags across multiple assets based on a search query',
      successDescription: 'status message',
    })
    .input(SearchSchema)
    .output(v.lazy(() => StatusMessageResponse)),
  patchOrgAssetsBulkTags: oc
    .route({
      method: 'PATCH',
      path: '/org/assets/bulk/tags',
      tags: ['Organization'],
      summary: 'Update tags across multiple assets based on a search query',
      successDescription: 'status message',
    })
    .input(AssetTagsWithSearchSchema)
    .output(v.lazy(() => StatusMessageResponse)),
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
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchOrgAssetsAssetIdComments: oc
    .route({
      method: 'PATCH',
      path: '/org/assets/{asset_id}/comments',
      tags: ['Organization'],
      summary: 'Update asset comments',
      successDescription: 'asset details',
    })
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        comments: v.pipe(v.string(), v.metadata({ examples: ['Sales Laptop'] })),
      }),
    )
    .output(AssetSchema),
  patchOrgAssetsAssetIdTags: oc
    .route({
      method: 'PATCH',
      path: '/org/assets/{asset_id}/tags',
      tags: ['Organization'],
      summary: 'Update asset tags',
      successDescription: 'asset details',
    })
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tags: v.pipe(v.string(), v.metadata({ examples: ['ThisTag=Value -OldTag'] })),
      }),
    )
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
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(ServiceSchema)),
  getOrgServicesSubnetStatsCsv: oc
    .route({
      method: 'GET',
      path: '/org/services/subnet.stats.csv',
      tags: ['Export'],
      summary: 'Subnet utilization statistics as as CSV',
      successDescription: 'subnet utilization stats as csv',
    })
    .input(v.object({ mask: v.optional(v.string()) })),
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
    .input(
      v.object({
        service_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        service_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getOrgSites: oc
    .route({
      method: 'GET',
      path: '/org/sites',
      tags: ['Organization'],
      summary: 'Get all sites',
      successDescription: 'array of sites',
    })
    .output(v.array(SiteSchema)),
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
    .input(
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchOrgSitesSiteId: oc
    .route({
      method: 'PATCH',
      path: '/org/sites/{site_id}',
      tags: ['Organization'],
      summary: 'Update a site definition',
      successDescription: 'site details',
    })
    .input(
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.metadata({ examples: ['County Office'] }))),
        excludes: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.10.1'] }))),
        name: v.pipe(v.string(), v.metadata({ examples: ['New Site'] })),
        scope: v.optional(v.pipe(v.string(), v.metadata({ examples: ['192.168.10.0/24'] }))),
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
    .input(
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TaskSchema),
  putOrgSitesSiteIdImportNessus: oc
    .route({
      method: 'PUT',
      path: '/org/sites/{site_id}/import/nessus',
      tags: ['Organization'],
      summary: 'Import a Nessus scan data file into a site',
      successDescription: 'import task',
    })
    .input(
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TaskSchema),
  putOrgSitesSiteIdScan: oc
    .route({
      method: 'PUT',
      path: '/org/sites/{site_id}/scan',
      tags: ['Organization'],
      summary: 'Create a scan task for a given site',
      successDescription: 'a created scan task',
    })
    .input(
      v.object({
        site_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TaskSchema),
  getOrgTasks: oc
    .route({
      method: 'GET',
      path: '/org/tasks',
      tags: ['Organization'],
      summary: 'Get all tasks (last 1000)',
      successDescription: 'array of tasks',
    })
    .input(v.object({ status: v.optional(v.string()), search: v.optional(v.string()) }))
    .output(v.array(TaskSchema)),
  getOrgTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/org/tasks/{task_id}',
      tags: ['Organization'],
      summary: 'Get task details',
      successDescription: 'task details',
    })
    .input(
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        agent_id: v.optional(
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
        client_id: v.optional(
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
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
        ),
        created_by: v.optional(
          v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['user@example.com'] })),
        ),
        created_by_user_id: v.optional(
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
        cruncher_id: v.optional(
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
        description: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Scan the headquarters hourly'] })),
        ),
        error: v.optional(v.pipe(v.string(), v.metadata({ examples: ['agent unavailable'] }))),
        hidden: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] }),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Hourly Scan'] }))),
        organization_id: v.optional(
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
        params: v.optional(v.record(v.string(), v.string())),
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
        recur: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        recur_frequency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['hour'] }))),
        recur_last: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
        ),
        recur_last_task_id: v.optional(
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
        recur_next: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
        ),
        site_id: v.optional(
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
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
        ),
        stats: v.optional(v.any()),
        status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['processed'] }))),
        template_id: v.optional(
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
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['scan'] }))),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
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
    .input(
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getOrgTasksTaskIdData: oc
    .route({
      method: 'GET',
      path: '/org/tasks/{task_id}/data',
      tags: ['Organization'],
      summary: 'Returns a temporary task scan data url',
      successDescription: 'Automatically created',
    })
    .input(
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postOrgTasksTaskIdHide: oc
    .route({
      method: 'POST',
      path: '/org/tasks/{task_id}/hide',
      tags: ['Organization'],
      summary: 'Signal that a completed task should be hidden',
      successDescription: 'Automatically created',
    })
    .input(
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getOrgTasksTaskIdLog: oc
    .route({
      method: 'GET',
      path: '/org/tasks/{task_id}/log',
      tags: ['Organization'],
      summary: 'Returns a temporary task log data url',
      successDescription: 'Automatically created',
    })
    .input(
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postOrgTasksTaskIdStop: oc
    .route({
      method: 'POST',
      path: '/org/tasks/{task_id}/stop',
      tags: ['Organization'],
      summary:
        'Signal that a task should be stopped or canceledThis will also remove recurring and scheduled tasks',
      successDescription: 'Automatically created',
    })
    .input(
      v.object({
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getOrgWireless: oc
    .route({
      method: 'GET',
      path: '/org/wireless',
      tags: ['Organization'],
      summary: 'Get all wireless LANs',
      successDescription: 'array of wireless LANs',
    })
    .input(v.object({ search: v.optional(v.string()) }))
    .output(v.array(WirelessSchema)),
  getOrgWirelessWirelessId: oc
    .route({
      method: 'GET',
      path: '/org/wireless/{wireless_id}',
      tags: ['Organization'],
      summary: 'Get wireless LAN details',
      successDescription: 'wireless details',
    })
    .input(
      v.object({
        wireless_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        wireless_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
