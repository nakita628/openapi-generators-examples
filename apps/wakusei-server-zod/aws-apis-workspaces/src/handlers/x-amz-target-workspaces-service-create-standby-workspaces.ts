import { os } from '@orpc/server'
import {
  CreateStandbyWorkspacesRequestSchema,
  CreateStandbyWorkspacesResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceCreateStandbyWorkspaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.CreateStandbyWorkspaces',
    description: 'Creates a standby WorkSpace in a secondary Region.',
    successDescription: 'Success',
  })
  .input(CreateStandbyWorkspacesRequestSchema)
  .output(CreateStandbyWorkspacesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
