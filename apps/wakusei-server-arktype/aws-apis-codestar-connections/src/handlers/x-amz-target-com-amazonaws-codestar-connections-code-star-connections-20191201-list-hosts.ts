import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListHostsOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHosts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
    description: 'Lists the hosts associated with your account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListHostsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
