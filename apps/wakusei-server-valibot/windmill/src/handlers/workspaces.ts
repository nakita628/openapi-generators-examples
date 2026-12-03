import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateWorkspaceSchema, UserWorkspaceListSchema, WorkspaceSchema } from '../components'

export const getWorkspacesList = os
  .route({
    method: 'GET',
    path: '/workspaces/list',
    tags: ['workspace'],
    summary: 'list all workspaces visible to me',
    successDescription: 'all workspaces',
  })
  .output(v.array(WorkspaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesAllowedDomainAutoInvite = os
  .route({
    method: 'GET',
    path: '/workspaces/allowed_domain_auto_invite',
    tags: ['workspace'],
    summary: 'is domain allowed for auto invi',
    successDescription: 'domain allowed or not',
  })
  .output(v.boolean())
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
  .input(v.object({ workspace_ids: v.array(v.string()) }))
  .output(v.record(v.string(), v.picklist(['active', 'archived', 'deleted'])))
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
  .input(v.object({ workspace_ids: v.array(v.string()) }))
  .output(v.record(v.string(), v.pipe(v.number(), v.integer())))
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(WorkspaceSchema))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesExistsUsername = os
  .route({
    method: 'POST',
    path: '/workspaces/exists_username',
    tags: ['workspace'],
    summary: 'exists username',
    successDescription: 'status',
  })
  .input(v.object({ id: v.string(), username: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesUnarchiveWorkspace = os
  .route({
    method: 'POST',
    path: '/workspaces/unarchive/{workspace}',
    tags: ['workspace'],
    summary: 'unarchive workspace',
    successDescription: 'status',
  })
  .input(v.object({ workspace: v.string() }))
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
    v.object({
      workspace: v.string(),
      only_delete_forks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
