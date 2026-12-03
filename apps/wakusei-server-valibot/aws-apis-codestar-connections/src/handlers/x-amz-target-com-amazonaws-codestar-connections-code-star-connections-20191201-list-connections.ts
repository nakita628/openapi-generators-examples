import { os } from '@orpc/server'
import * as v from 'valibot'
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ProviderTypeFilter: v.optional(
          v.intersect([
            ProviderTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
              ),
            ),
          ]),
        ),
        HostArnFilter: v.optional(
          v.intersect([
            HostArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the list of connections to those associated with a specified host.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListConnectionsOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
