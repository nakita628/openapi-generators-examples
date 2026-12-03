import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HostArnSchema, ListConnectionsOutputSchema, ProviderTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnectionsRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListConnections:
      t.procedure
        .input(
          v.partial(
            v.object({
              MaxResults: v.string(),
              NextToken: v.string(),
              ProviderTypeFilter: v.intersect([
                ProviderTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Filters the list of connections to those associated with a specified provider, such as Bitbucket.',
                  ),
                ),
              ]),
              HostArnFilter: v.intersect([
                HostArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Filters the list of connections to those associated with a specified host.',
                  ),
                ),
              ]),
            }),
          ),
        )
        .output(ListConnectionsOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
