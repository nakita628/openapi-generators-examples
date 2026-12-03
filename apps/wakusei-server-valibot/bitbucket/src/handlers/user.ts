import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWorkspaceAccessSchema,
  WorkspaceMembershipSchema,
} from '../components'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['Users'],
    summary: 'Get current user',
    description: 'Returns the currently logged in user.',
    successDescription: 'The current user.',
  })
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserEmails = os
  .route({
    method: 'GET',
    path: '/user/emails',
    tags: ['Users'],
    summary: 'List email addresses for current user',
    description:
      "Returns all the authenticated user's email addresses. Both\nconfirmed and unconfirmed.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserEmailsEmail = os
  .route({
    method: 'GET',
    path: '/user/emails/{email}',
    tags: ['Users'],
    summary: 'Get an email address for current user',
    description:
      "Returns details about a specific one of the authenticated user's\nemail addresses.\n\nDetails describe whether the address has been confirmed by the user and\nwhether it is the user's primary address or not.",
  })
  .input(v.object({ email: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserWorkspaces = os
  .route({
    method: 'GET',
    path: '/user/workspaces',
    tags: ['Workspaces'],
    summary: 'List workspaces for the current user',
    description:
      'Returns an object for each workspace accessible to the caller. This object\nalso contains details on whether the caller has admin permissions on the workspace\n(`"administrator" = true`) or not (`"administrator" = false`).\n\nQueries support filtering based on administrator permissions,\n[sorting](/cloud/bitbucket/rest/intro/#sorting-query-results) or\n[filtering](/cloud/bitbucket/rest/intro/#filtering) by `slug`. Results can\nbe [paginated](/cloud/bitbucket/rest/intro/#pagination).',
    successDescription: 'The list of workspaces accessible by the authenticated user.',
  })
  .input(
    v.object({
      sort: v.optional(v.string()),
      administrator: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(PaginatedWorkspaceAccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserWorkspacesWorkspacePermission = os
  .route({
    method: 'GET',
    path: '/user/workspaces/{workspace}/permission',
    tags: ['Workspaces'],
    summary: 'Get user permission on a workspace',
    description:
      "Returns the caller's effective role; as in, the highest level of privilege\nthe caller has for the workspace.\nIf the calling user is a member of multiple groups with distinct roles, only the\nhighest level is returned.\n\nPermissions can be:\n\n* `owner`\n* `create-project`\n* `collaborator` (deprecated; see this\n[deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/) for more details)\n* `member`",
    successDescription: 'The user that is part of a workspace.',
  })
  .input(v.object({ workspace: v.string() }))
  .output(WorkspaceMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserWorkspacesWorkspacePermissionsRepositories = os
  .route({
    method: 'GET',
    path: '/user/workspaces/{workspace}/permissions/repositories',
    tags: ['Repositories'],
    summary: 'List repository permissions in a workspace for a user',
    description:
      'Returns an object for each repository the caller has explicit access to in the\nspecified workspace and their effective permission — the highest level of\npermission the caller has. This does not return public repositories that the\nuser was not granted any specific permission in, and does not distinguish between\nexplicit and implicit privileges.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering) by\nrepository or permission by adding the following query string\nparameters:\n\n* `q=repository.name="bits"` or `q=permission>"read"`\n* `sort=repository.name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
    successDescription:
      'The list of repository permissions for the authenticated user in the specified workspace.',
  })
  .input(
    v.object({ workspace: v.string(), q: v.optional(v.string()), sort: v.optional(v.string()) }),
  )
  .output(PaginatedRepositoryPermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
