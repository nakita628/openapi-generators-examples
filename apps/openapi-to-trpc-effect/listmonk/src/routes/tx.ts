import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransactionalMessageSchema } from '../components'

const t = initTRPC.create()

export const txRouter = t.router({
  postTx: t.procedure
    .input(Schema.toStandardSchemaV1(TransactionalMessageSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Boolean) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
