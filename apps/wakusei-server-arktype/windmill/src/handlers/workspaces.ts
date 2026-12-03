import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateWorkspaceSchema, UserWorkspaceListSchema, WorkspaceSchema } from '../components'

export const getWorkspacesList = os
  .route({
    method: 'GET',
    path: '/workspaces/list',
    tags: ['workspace'],
    summary: 'list all workspaces visible to me',
    successDescription: 'all workspaces',
  })
  .output(type(WorkspaceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesAllowedDomainAutoInvite = os
  .route({
    method: 'GET',
    path: '/workspaces/allowed_domain_auto_invite',
    tags: ['workspace'],
    summary: 'is domain allowed for auto invi',
    successDescription: 'domain allowed or not',
  })
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesUsers = os
  .route({
    method: 'GET',
    path: '/workspaces/users',
    tags: ['workspace'],
    summary: 'list all workspaces visible to me with user info',
    successDescription: 'workspace with associated username',
  })
  .output(UserWorkspaceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesSessionWorkspaceStatus = os
  .route({
    method: 'POST',
    path: '/workspaces/session_workspace_status',
    tags: ['workspace'],
    summary: 'get the lifecycle status of workspaces referenced by client-side sessions',
    successDescription: 'map of workspace id to status (active, archived, or deleted)',
  })
  .input(type({ workspace_ids: 'string[]' }))
  .output(type({ '[string]': "'active' | 'archived' | 'deleted'" }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesSessionWorkspaceRetention = os
  .route({
    method: 'POST',
    path: '/workspaces/session_workspace_retention',
    tags: ['workspace'],
    summary: 'get the AI session retention of workspaces referenced by client-side sessions',
    successDescription:
      'map of workspace id to its `ai_config.sessions_retention_days`; a workspace without a retention, or one the caller cannot be authenticated into, is absent',
  })
  .input(type({ workspace_ids: 'string[]' }))
  .output(type({ '[string]': 'number.integer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesListAsSuperadmin = os
  .route({
    method: 'GET',
    path: '/workspaces/list_as_superadmin',
    tags: ['workspace'],
    summary: 'list all workspaces as super admin (require to be super admin)',
    successDescription: 'workspaces',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(WorkspaceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesCreate = os
  .route({
    method: 'POST',
    path: '/workspaces/create',
    tags: ['workspace'],
    summary: 'create workspace',
    successStatus: 201,
    successDescription: 'token created',
  })
  .input(CreateWorkspaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesExists = os
  .route({
    method: 'POST',
    path: '/workspaces/exists',
    tags: ['workspace'],
    summary: 'exists workspace',
    successDescription: 'status',
  })
  .input(type({ id: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesExistsUsername = os
  .route({
    method: 'POST',
    path: '/workspaces/exists_username',
    tags: ['workspace'],
    summary: 'exists username',
    successDescription: 'status',
  })
  .input(type({ id: 'string', username: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesUnarchiveWorkspace = os
  .route({
    method: 'POST',
    path: '/workspaces/unarchive/{workspace}',
    tags: ['workspace'],
    summary: 'unarchive workspace',
    successDescription: 'status',
  })
  .input(type({ workspace: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesDeleteWorkspace = os
  .route({
    method: 'DELETE',
    path: '/workspaces/delete/{workspace}',
    tags: ['workspace'],
    summary: 'delete workspace (require super admin)',
    successDescription: 'status',
  })
  .input(
    type({
      workspace: type('string'),
      'only_delete_forks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
