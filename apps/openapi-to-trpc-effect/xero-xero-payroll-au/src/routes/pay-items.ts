import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PayItemSchema, PayItemsSchema } from '../components'

const t = initTRPC.create()

export const PayItemsRouter = t.router({
  getPayItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayItemsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPayItems: t.procedure
    .input(Schema.toStandardSchemaV1(PayItemSchema))
    .output(Schema.toStandardSchemaV1(PayItemsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
