import { os } from '@orpc/server'
import * as z from 'zod'
import { WorkspaceSchema } from '../components'

export const getWorkspacesWorkspaceId = os
  .route({
    method: 'GET',
    path: '/workspaces/workspaceId',
    tags: ['Workspaces'],
    summary: 'Get workspace',
    description: 'Returns workspace information',
    successDescription: 'Workspace information',
  })
  .input(z.object({ workspaceId: z.string() }))
  .output(z.object({ response: WorkspaceSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkspacesWorkspaceId = os
  .route({
    method: 'DELETE',
    path: '/workspaces/workspaceId',
    tags: ['Workspaces'],
    summary: 'Delete workspace',
    description: 'Deletes the workspace',
    successDescription: 'The request was successfully executed.',
  })
  .input(z.object({ workspaceId: z.string() }))
  .output(
    z.object({
      response: z
        .object({
          success: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
