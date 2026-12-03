import { os } from '@orpc/server'
import { GetConnectionInputSchema, GetConnectionOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnection =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetConnection',
      description:
        'Returns the connection ARN and details such as status, owner, and provider type.',
      successDescription: 'Success',
    })
    .input(GetConnectionInputSchema)
    .output(GetConnectionOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
