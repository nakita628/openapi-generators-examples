import { os } from '@orpc/server'
import {
  DescribeConnectionAliasPermissionsRequestSchema,
  DescribeConnectionAliasPermissionsResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeConnectionAliasPermissions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeConnectionAliasPermissions',
    description:
      'Describes the permissions that the owner of a connection alias has granted to another Amazon Web Services account for the specified connection alias. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
    successDescription: 'Success',
  })
  .input(DescribeConnectionAliasPermissionsRequestSchema)
  .output(DescribeConnectionAliasPermissionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
