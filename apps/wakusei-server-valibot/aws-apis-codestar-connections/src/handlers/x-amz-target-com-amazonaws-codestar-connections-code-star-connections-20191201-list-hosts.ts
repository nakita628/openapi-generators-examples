import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListHostsOutputSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHosts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListHosts',
    description: 'Lists the hosts associated with your account.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListHostsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
