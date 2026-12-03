import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ search: z.string().exactOptional() }))
  .output(z.array(AgentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountCredentials = os
  .route({
    method: 'GET',
    path: '/account/credentials',
    tags: ['Account'],
    summary: 'Get all account credentials',
    successDescription: 'array of credentials',
  })
  .input(z.object({ search: z.string().exactOptional() }))
  .output(z.array(CredentialSchema))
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
  .input(z.object({ credential_id: z.uuid() }))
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
  .input(z.object({ credential_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountEventsJson = os
  .route({
    method: 'GET',
    path: '/account/events.json',
    tags: ['Account'],
    summary: 'System event log as JSON',
    successDescription: 'filtered event results',
  })
  .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
  .output(z.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountEventsJsonl = os
  .route({
    method: 'GET',
    path: '/account/events.jsonl',
    tags: ['Account'],
    summary: 'System event log as JSON line-delimited',
    successDescription: 'filtered event results',
  })
  .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
  .output(z.array(EventSchema))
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
  .input(z.object({ group_id: z.uuid() }))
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
  .input(z.object({ group_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountKeys = os
  .route({
    method: 'GET',
    path: '/account/keys',
    tags: ['Account'],
    summary: 'Get all active API keys',
    successDescription: 'array of keys',
  })
  .output(z.array(APIKeySchema))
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
  .input(z.object({ key_id: z.uuid() }))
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
  .input(z.object({ key_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountKeysKeyIdRotate = os
  .route({
    method: 'PATCH',
    path: '/account/keys/{key_id}/rotate',
    tags: ['Account'],
    summary: 'Rotates the key secret',
    successDescription: 'key details',
  })
  .input(z.object({ key_id: z.uuid() }))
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
  .input(z.object({ search: z.string().exactOptional() }))
  .output(z.array(OrganizationSchema))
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
  .input(z.object({ org_id: z.uuid() }))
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
  .input(z.object({ org_id: z.uuid() }))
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
    z.object({
      org_id: z.uuid(),
      description: z
        .string()
        .meta({ examples: ['Wobbly Widgets, Inc.'] })
        .exactOptional(),
      expiration_assets_offline: z
        .string()
        .meta({ examples: ['365'] })
        .exactOptional(),
      expiration_assets_stale: z
        .string()
        .meta({ examples: ['365'] })
        .exactOptional(),
      expiration_scans: z
        .string()
        .meta({ examples: ['365'] })
        .exactOptional(),
      export_token: z
        .string()
        .meta({ examples: ['ETXXXXXXXXXXXXXXXX'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ examples: ['My Organization'] })
        .exactOptional(),
      parent_id: z
        .uuid()
        .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
        .exactOptional(),
      project: z
        .string()
        .meta({ examples: [false] })
        .exactOptional(),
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
  .input(z.object({ org_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountOrgsOrgIdExportTokenRotate = os
  .route({
    method: 'PATCH',
    path: '/account/orgs/{org_id}/exportToken/rotate',
    tags: ['Account'],
    summary: 'Rotates the organization export token and returns the updated organization',
    successDescription: 'organization details',
  })
  .input(z.object({ org_id: z.uuid() }))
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
  .input(z.object({ search: z.string().exactOptional() }))
  .output(z.array(SiteSchema))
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
  .input(z.object({ group_mapping_id: z.uuid() }))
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
  .input(z.object({ group_mapping_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountTasks = os
  .route({
    method: 'GET',
    path: '/account/tasks',
    tags: ['Account'],
    summary: 'Get all task details across all organizations (up to 1000)',
    successDescription: 'array of tasks',
  })
  .input(z.object({ search: z.string().exactOptional() }))
  .output(z.array(TaskSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountTasksTemplates = os
  .route({
    method: 'GET',
    path: '/account/tasks/templates',
    tags: ['Account'],
    summary: 'Get all scan templates across all organizations (up to 1000)',
    successDescription: 'array of scan templates',
  })
  .input(z.object({ search: z.string().exactOptional() }))
  .output(z.array(ScanTemplateSchema))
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
  .input(z.object({ scan_template_id: z.uuid() }))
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
  .input(z.object({ scan_template_id: z.uuid() }))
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
  .output(z.array(UserSchema))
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
  .input(z.object({ user_id: z.uuid() }))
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
  .input(z.object({ user_id: z.uuid() }))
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
    z.object({
      user_id: z.uuid(),
      client_admin: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      email: z
        .string()
        .meta({ examples: ['jsmith@example.com'] })
        .exactOptional(),
      first_name: z
        .string()
        .meta({ examples: ['James'] })
        .exactOptional(),
      last_name: z
        .string()
        .meta({ examples: ['Smith'] })
        .exactOptional(),
      org_default_role: z
        .string()
        .meta({ examples: ['admin'] })
        .exactOptional(),
      org_roles: z.any().exactOptional(),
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
  .input(z.object({ user_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountUsersUserIdResetMFA = os
  .route({
    method: 'PATCH',
    path: '/account/users/{user_id}/resetMFA',
    tags: ['Account'],
    summary: "Resets the user's MFA tokens",
    successDescription: 'Automatically created',
  })
  .input(z.object({ user_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountUsersUserIdResetPassword = os
  .route({
    method: 'PATCH',
    path: '/account/users/{user_id}/resetPassword',
    tags: ['Account'],
    summary: 'Sends the user a password reset email',
    successDescription: 'Automatically created',
  })
  .input(z.object({ user_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
