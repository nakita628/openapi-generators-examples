import { initTRPC, TRPCError } from '@trpc/server'
import { CreateConnectionInputSchema, CreateConnectionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnectionRouter =
  t.router({
    postXAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201CreateConnection:
      t.procedure
        .input(CreateConnectionInputSchema)
        .output(CreateConnectionOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
