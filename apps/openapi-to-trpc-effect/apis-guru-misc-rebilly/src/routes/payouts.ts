import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PayoutRequestSchema, TransactionSchema } from '../components'

const t = initTRPC.create()

export const payoutsRouter = t.router({
  postPayouts: t.procedure
    .input(Schema.toStandardSchemaV1(PayoutRequestSchema))
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
