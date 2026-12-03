import { os } from '@orpc/server'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResource =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
      description:
        'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.',
      successDescription: 'Success',
    })
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
