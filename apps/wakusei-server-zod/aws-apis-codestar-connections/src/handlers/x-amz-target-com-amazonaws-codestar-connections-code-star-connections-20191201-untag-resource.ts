import { os } from '@orpc/server'
import { UntagResourceInputSchema, UntagResourceOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UntagResource =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
      description: 'Removes tags from an AWS resource.',
      successDescription: 'Success',
    })
    .input(UntagResourceInputSchema)
    .output(UntagResourceOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
