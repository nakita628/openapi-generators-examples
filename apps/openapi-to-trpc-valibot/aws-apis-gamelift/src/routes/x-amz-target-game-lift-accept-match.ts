import { initTRPC, TRPCError } from '@trpc/server'
import { AcceptMatchInputSchema, AcceptMatchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftAcceptMatchRouter = t.router({
  postXAmzTargetGameLiftAcceptMatch: t.procedure
    .input(AcceptMatchInputSchema)
    .output(AcceptMatchOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
