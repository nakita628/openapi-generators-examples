import { os } from '@orpc/server'
import { UpdateHostInputSchema, UpdateHostOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201UpdateHost = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UpdateHost',
    description: 'Updates a specified host with the provided configurations.',
    successDescription: 'Success',
  })
  .input(UpdateHostInputSchema)
  .output(UpdateHostOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
