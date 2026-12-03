import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      workspace_slug: v.string(),
      include_orbit_level_counts: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
