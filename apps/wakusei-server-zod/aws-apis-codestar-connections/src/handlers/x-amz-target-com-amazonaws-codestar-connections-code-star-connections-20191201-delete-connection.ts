import { os } from '@orpc/server'
import { DeleteConnectionInputSchema, DeleteConnectionOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteConnection =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.DeleteConnection',
      description: 'The connection to be deleted.',
      successDescription: 'Success',
    })
    .input(DeleteConnectionInputSchema)
    .output(DeleteConnectionOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
