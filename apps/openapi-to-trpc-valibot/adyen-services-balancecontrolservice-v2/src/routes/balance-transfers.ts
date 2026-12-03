import { initTRPC, TRPCError } from '@trpc/server'
import { BalanceTransferRequestSchema, BalanceTransferResponseSchema } from '../components'

const t = initTRPC.create()

export const balanceTransfersRouter = t.router({
  postBalanceTransfers: t.procedure
    .input(BalanceTransferRequestSchema)
    .output(BalanceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
