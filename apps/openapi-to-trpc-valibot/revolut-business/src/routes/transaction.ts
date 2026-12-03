import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionRouter = t.router({
  getTransactionId: t.procedure
    .input(v.object({ id: v.string(), id_type: v.optional(v.literal('request_id')) }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
