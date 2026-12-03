import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransactionSchema } from '../components'

const t = initTRPC.create()

export const transactionRouter = t.router({
  getTransactionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          id_type: Schema.optionalKey(Schema.Literal('request_id')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
