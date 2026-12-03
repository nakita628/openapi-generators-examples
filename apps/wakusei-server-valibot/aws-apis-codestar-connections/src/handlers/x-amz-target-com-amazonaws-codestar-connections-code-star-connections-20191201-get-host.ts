import { os } from '@orpc/server'
import { GetHostInputSchema, GetHostOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetHost = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.GetHost',
    description:
      'Returns the host ARN and details such as status, provider type, endpoint, and, if applicable, the VPC configuration.',
    successDescription: 'Success',
  })
  .input(GetHostInputSchema)
  .output(GetHostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
