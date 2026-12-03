import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ workspaceId: type('string') }))
  .output(type({ 'response?': WorkspaceSchema }))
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
  .input(type({ workspaceId: type('string') }))
  .output(type({ 'response?': type({ 'success?': 'boolean' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
