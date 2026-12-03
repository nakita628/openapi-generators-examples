import { initTRPC, TRPCError } from '@trpc/server'
import { GetConnectionInputSchema, GetConnectionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnectionRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201GetConnection:
      t.procedure
        .input(GetConnectionInputSchema)
        .output(GetConnectionOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
