import { os } from '@orpc/server'
import { CreateConnectionInputSchema, CreateConnectionOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnection =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateConnection',
      description:
        'Creates a connection that can then be given to other AWS services like CodePipeline so that it can access third-party code repositories. The connection is in pending status until the third-party connection handshake is completed from the console.',
      successDescription: 'Success',
    })
    .input(CreateConnectionInputSchema)
    .output(CreateConnectionOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
