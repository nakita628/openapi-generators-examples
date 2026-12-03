import { os } from '@orpc/server'
import { DeleteHostInputSchema, DeleteHostOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHost = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteHost',
    description:
      '<p>The host to be deleted. Before you delete a host, all connections associated to the host must be deleted.</p> <note> <p>A host cannot be deleted if it is in the VPC_CONFIG_INITIALIZING or VPC_CONFIG_DELETING state.</p> </note>',
    successDescription: 'Success',
  })
  .input(DeleteHostInputSchema)
  .output(DeleteHostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
