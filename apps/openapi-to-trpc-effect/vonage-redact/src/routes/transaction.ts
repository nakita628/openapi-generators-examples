import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RedactTransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionRouter = t.router({
  postTransaction: t.procedure
    .input(Schema.toStandardSchemaV1(RedactTransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
