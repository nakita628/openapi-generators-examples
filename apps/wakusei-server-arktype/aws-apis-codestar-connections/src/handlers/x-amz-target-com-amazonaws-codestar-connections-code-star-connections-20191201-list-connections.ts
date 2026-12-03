import { os } from '@orpc/server'
import { type } from 'arktype'
import { HostArnSchema, ListConnectionsOutputSchema, ProviderTypeSchema } from '../components'

export const postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnections =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListConnections',
      description: 'Lists the connections associated with your account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        'ProviderTypeFilter?': type(ProviderTypeSchema).and(
          type('unknown').describe(
            'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
          ),
        ),
        'HostArnFilter?': type(HostArnSchema).and(
          type('unknown').describe(
            'Filters the list of connections to those associated with a specified host.',
          ),
        ),
      }),
    )
    .output(ListConnectionsOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
