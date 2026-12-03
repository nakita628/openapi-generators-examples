import { os } from '@orpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ProviderTypeFilter: z
          .intersection(
            ProviderTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
              }),
          )
          .exactOptional(),
        HostArnFilter: z
          .intersection(
            HostArnSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the list of connections to those associated with a specified host.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListConnectionsOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
