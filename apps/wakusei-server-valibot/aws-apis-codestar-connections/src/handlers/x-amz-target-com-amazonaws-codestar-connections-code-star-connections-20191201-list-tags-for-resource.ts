import { os } from '@orpc/server'
import { ListTagsForResourceInputSchema, ListTagsForResourceOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResource =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
      description:
        'Gets the set of key-value pairs (metadata) that are used to manage the resource.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceInputSchema)
    .output(ListTagsForResourceOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
