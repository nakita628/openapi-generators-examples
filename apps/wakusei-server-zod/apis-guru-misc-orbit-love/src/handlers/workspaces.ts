import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      workspace_slug: z.string(),
      include_orbit_level_counts: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
