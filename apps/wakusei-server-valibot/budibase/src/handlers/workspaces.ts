import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeploymentOutputSchema,
  NameSearchSchema,
  UserGroupListSchema,
  WorkspaceOutputSchema,
  WorkspaceSchema,
  WorkspaceSearchSchema,
} from '../components'

export const postWorkspaces = os
  .route({
    method: 'POST',
    path: '/workspaces',
    tags: ['workspaces'],
    summary: 'Create a workspace',
    successDescription: 'Returns the created workspace.',
  })
  .input(WorkspaceSchema)
  .output(WorkspaceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceId = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspaceId}',
    tags: ['workspaces'],
    summary: 'Retrieve a workspace',
    successDescription: 'Returns the retrieved workspace.',
  })
  .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
  .output(WorkspaceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkspacesWorkspaceId = os
  .route({
    method: 'PUT',
    path: '/workspaces/{workspaceId}',
    tags: ['workspaces'],
    summary: 'Update a workspace',
    successDescription: 'Returns the updated workspace.',
  })
  .input(
    v.object({
      workspaceId: v.optional(v.string(), '{{workspaceId}}'),
      name: v.pipe(v.string(), v.description('The name of the app.')),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL by which the app is accessed, this must be URL encoded.'),
        ),
      ),
    }),
  )
  .output(WorkspaceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspaceId = os
  .route({
    method: 'DELETE',
    path: '/workspaces/{workspaceId}',
    tags: ['workspaces'],
    summary: 'Delete a workspace',
    successDescription: 'Returns the deleted workspace.',
  })
  .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
  .output(WorkspaceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceIdPublish = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspaceId}/publish',
    tags: ['workspaces'],
    summary: 'Publish a workspace',
    successDescription: 'Returns the deployment object.',
  })
  .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
  .output(DeploymentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceIdUnpublish = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspaceId}/unpublish',
    tags: ['workspaces'],
    summary: 'Unpublish a workspace',
    successStatus: 204,
    successDescription: 'The workspace was published successfully.',
  })
  .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceIdImport = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspaceId}/import',
    tags: ['workspaces'],
    summary: 'Import a workspace to an existing workspace 🔒',
    description: 'This endpoint is only available on an enterprise license.',
    successStatus: 204,
    successDescription: 'Workspace has been updated.',
  })
  .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesWorkspaceIdExport = os
  .route({
    method: 'POST',
    path: '/workspaces/{workspaceId}/export',
    tags: ['workspaces'],
    summary: 'Export a workspace 🔒',
    description: 'This endpoint is only available on an enterprise license.',
    successDescription:
      'A gzip tarball containing the workspace export, encrypted if password provided.',
  })
  .input(
    v.object({
      workspaceId: v.optional(v.string(), '{{workspaceId}}'),
      encryptPassword: v.pipe(
        v.string(),
        v.description('An optional password used to encrypt the export.'),
      ),
      excludeRows: v.pipe(
        v.boolean(),
        v.description('Set whether the internal table rows should be excluded from the export.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceIdGroups = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspaceId}/groups',
    tags: ['workspaces'],
    summary: 'List user groups for a workspace',
    description:
      'Returns groups that grant role or builder access to this workspace. Requires a global admin API key and the user groups and expanded public API features. Both development and production workspace IDs are accepted. SCIM-managed groups are included but their memberships cannot be changed through the public user API.',
    successDescription: 'Returns the groups associated with the workspace.',
  })
  .input(v.object({ workspaceId: v.optional(v.string(), '{{workspaceId}}') }))
  .output(UserGroupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspacesSearch = os
  .route({
    method: 'POST',
    path: '/workspaces/search',
    tags: ['workspaces'],
    summary: 'Search for workspaces',
    description: 'Based on workspace properties (currently only name) search for workspaces.',
    successDescription: 'Returns the workspaces that were found based on the search parameters.',
  })
  .input(NameSearchSchema)
  .output(WorkspaceSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
