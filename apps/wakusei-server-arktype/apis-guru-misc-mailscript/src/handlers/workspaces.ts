import { os } from '@orpc/server'
import { AddWorkspaceRequestSchema, GetAllWorkspacesResponseSchema } from '../components'

export const getWorkspaces = os
  .route({
    method: 'GET',
    path: '/workspaces',
    tags: ['workspaces'],
    summary: 'Get all workspaces you have access to',
    successDescription: 'successful operation',
  })
  .output(GetAllWorkspacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkspaces = os
  .route({
    method: 'POST',
    path: '/workspaces',
    tags: ['workspaces'],
    summary: 'Claim a Mailscript workspace',
    description: 'An attendant address will be created as well',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(AddWorkspaceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
