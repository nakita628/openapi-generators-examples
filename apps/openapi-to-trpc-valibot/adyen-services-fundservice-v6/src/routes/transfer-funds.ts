import { initTRPC, TRPCError } from '@trpc/server'
import { TransferFundsRequestSchema, TransferFundsResponseSchema } from '../components'

const t = initTRPC.create()

export const transferFundsRouter = t.router({
  postTransferFunds: t.procedure
    .input(TransferFundsRequestSchema)
    .output(TransferFundsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
