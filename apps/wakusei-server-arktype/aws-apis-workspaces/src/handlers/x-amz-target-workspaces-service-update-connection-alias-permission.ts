import { os } from '@orpc/server'
import {
  UpdateConnectionAliasPermissionRequestSchema,
  UpdateConnectionAliasPermissionResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceUpdateConnectionAliasPermission = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.UpdateConnectionAliasPermission',
    description:
      '<p>Shares or unshares a connection alias with one account by specifying whether that account has permission to associate the connection alias with a directory. If the association permission is granted, the connection alias is shared with that account. If the association permission is revoked, the connection alias is unshared with the account. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region Redirection for Amazon WorkSpaces</a>.</p> <note> <ul> <li> <p>Before performing this operation, call <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeConnectionAliases.html"> DescribeConnectionAliases</a> to make sure that the current state of the connection alias is <code>CREATED</code>.</p> </li> <li> <p>To delete a connection alias that has been shared, the shared account must first disassociate the connection alias from any directories it has been associated with. Then you must unshare the connection alias from the account it has been shared with. You can delete a connection alias only after it is no longer shared with any accounts or associated with any directories.</p> </li> </ul> </note>',
    successDescription: 'Success',
  })
  .input(UpdateConnectionAliasPermissionRequestSchema)
  .output(UpdateConnectionAliasPermissionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
