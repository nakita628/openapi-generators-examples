import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ workspaceId: v.string() }))
  .output(v.partial(v.object({ response: WorkspaceSchema })))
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
  .input(v.object({ workspaceId: v.string() }))
  .output(
    v.partial(
      v.object({
        response: v.partial(
          v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
