import { os } from '@orpc/server'
import {
  CreateConnectionAliasRequestSchema,
  CreateConnectionAliasResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceCreateConnectionAlias = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.CreateConnectionAlias',
    description:
      'Creates the specified connection alias for use with cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.',
    successDescription: 'Success',
  })
  .input(CreateConnectionAliasRequestSchema)
  .output(CreateConnectionAliasResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
