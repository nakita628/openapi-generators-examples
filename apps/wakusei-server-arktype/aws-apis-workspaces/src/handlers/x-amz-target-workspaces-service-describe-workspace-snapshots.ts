import { os } from '@orpc/server'
import {
  DescribeWorkspaceSnapshotsRequestSchema,
  DescribeWorkspaceSnapshotsResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshots = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots',
    description: 'Describes the snapshots for the specified WorkSpace.',
    successDescription: 'Success',
  })
  .input(DescribeWorkspaceSnapshotsRequestSchema)
  .output(DescribeWorkspaceSnapshotsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
