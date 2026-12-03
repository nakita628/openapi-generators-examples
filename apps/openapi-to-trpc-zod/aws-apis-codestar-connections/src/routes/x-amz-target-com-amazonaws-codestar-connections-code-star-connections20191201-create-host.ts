import { initTRPC, TRPCError } from '@trpc/server'
import { CreateHostInputSchema, CreateHostOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHostRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateHost: t.procedure
      .input(CreateHostInputSchema)
      .output(CreateHostOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
