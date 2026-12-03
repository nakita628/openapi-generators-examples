import { os } from '@orpc/server'
import {
  DescribeConnectionAliasesRequestSchema,
  DescribeConnectionAliasesResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeConnectionAliases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeConnectionAliases',
    description:
      'Retrieves a list that describes the connection aliases used for cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
    successDescription: 'Success',
  })
  .input(DescribeConnectionAliasesRequestSchema)
  .output(DescribeConnectionAliasesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
