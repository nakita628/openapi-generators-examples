import { os } from '@orpc/server'
import {
  DescribeWorkspaceImagePermissionsRequestSchema,
  DescribeWorkspaceImagePermissionsResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceImagePermissions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImagePermissions',
    description:
      'Describes the permissions that the owner of an image has granted to other Amazon Web Services accounts for an image.',
    successDescription: 'Success',
  })
  .input(DescribeWorkspaceImagePermissionsRequestSchema)
  .output(DescribeWorkspaceImagePermissionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
