import { initTRPC, TRPCError } from '@trpc/server'
import { TransactionStatusRequestSchema, TransactionStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const transactionstatusRouter = t.router({
  postTransactionstatus: t.procedure
    .input(TransactionStatusRequestSchema)
    .output(TransactionStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
