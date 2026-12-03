import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListHostsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHostsRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListHosts: t.procedure
      .input(
        z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
      )
      .output(ListHostsOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
