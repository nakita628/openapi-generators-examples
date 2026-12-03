import { initTRPC, TRPCError } from '@trpc/server'
import { PayoutAccountHolderRequestSchema, PayoutAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const payoutAccountHolderRouter = t.router({
  postPayoutAccountHolder: t.procedure
    .input(PayoutAccountHolderRequestSchema)
    .output(PayoutAccountHolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
