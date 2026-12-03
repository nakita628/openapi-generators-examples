import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteHostInputSchema, DeleteHostOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHostRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201DeleteHost: t.procedure
      .input(DeleteHostInputSchema)
      .output(DeleteHostOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
