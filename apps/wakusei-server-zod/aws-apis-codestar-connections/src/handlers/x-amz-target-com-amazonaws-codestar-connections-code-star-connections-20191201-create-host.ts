import { os } from '@orpc/server'
import { CreateHostInputSchema, CreateHostOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHost = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.CreateHost',
    description:
      '<p>Creates a resource that represents the infrastructure where a third-party provider is installed. The host is used when you create connections to an installed third-party provider type, such as GitHub Enterprise Server. You create one host for all connections to that provider.</p> <note> <p>A host created through the CLI or the SDK is in `PENDING` status by default. You can make its status `AVAILABLE` by setting up the host in the console.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateHostInputSchema)
  .output(CreateHostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
