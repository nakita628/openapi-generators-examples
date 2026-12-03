import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListHostsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHosts: t.procedure
      .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
      .output(ListHostsOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
