import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateMacSecKeyRequestSchema, AssociateMacSecKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAssociateMacSecKeyRouter = t.router({
  postXAmzTargetOvertureServiceAssociateMacSecKey: t.procedure
    .input(AssociateMacSecKeyRequestSchema)
    .output(AssociateMacSecKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
