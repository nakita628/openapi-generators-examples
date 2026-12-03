import { os } from '@orpc/server'
import {
  DisassociateConnectionAliasRequestSchema,
  DisassociateConnectionAliasResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDisassociateConnectionAlias = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DisassociateConnectionAlias',
    description:
      '<p>Disassociates a connection alias from a directory. Disassociating a connection alias disables cross-Region redirection between two directories in different Regions. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <p>Before performing this operation, call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </note>',
    successDescription: 'Success',
  })
  .input(DisassociateConnectionAliasRequestSchema)
  .output(DisassociateConnectionAliasResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
