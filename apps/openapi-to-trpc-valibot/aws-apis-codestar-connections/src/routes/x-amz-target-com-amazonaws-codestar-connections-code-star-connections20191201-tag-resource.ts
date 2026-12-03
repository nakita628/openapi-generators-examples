import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResourceRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201TagResource: t.procedure
      .input(TagResourceInputSchema)
      .output(TagResourceOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
