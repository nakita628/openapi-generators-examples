import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateMemberAccountRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceDisassociateMemberAccountRouter = t.router({
  postXAmzTargetMacieServiceDisassociateMemberAccount: t.procedure
    .input(DisassociateMemberAccountRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
