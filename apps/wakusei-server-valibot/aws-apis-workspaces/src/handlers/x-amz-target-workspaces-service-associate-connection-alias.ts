import { os } from '@orpc/server'
import {
  AssociateConnectionAliasRequestSchema,
  AssociateConnectionAliasResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceAssociateConnectionAlias = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.AssociateConnectionAlias',
    description:
      '<p>Associates the specified connection alias with the specified directory to enable cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <p>Before performing this operation, call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(AssociateConnectionAliasRequestSchema)
  .output(AssociateConnectionAliasResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
