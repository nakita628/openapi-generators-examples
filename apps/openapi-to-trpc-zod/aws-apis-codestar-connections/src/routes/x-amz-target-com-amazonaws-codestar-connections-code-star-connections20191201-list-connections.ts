import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HostArnSchema, ListConnectionsOutputSchema, ProviderTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnections:
      t.procedure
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
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
