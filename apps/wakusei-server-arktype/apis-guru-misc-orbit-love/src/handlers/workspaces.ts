import { os } from '@orpc/server'
import { type } from 'arktype'

export const getWorkspaces = os
  .route({
    method: 'GET',
    path: '/workspaces',
    tags: ['Workspaces'],
    summary: 'Get all workspaces for the current user',
    successDescription: 'success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkspacesWorkspaceSlug = os
  .route({
    method: 'GET',
    path: '/workspaces/{workspace_slug}',
    tags: ['Workspaces'],
    summary: 'Get a workspace',
    successDescription: 'success',
  })
  .input(
    type({
      workspace_slug: type('string'),
      'include_orbit_level_counts?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
