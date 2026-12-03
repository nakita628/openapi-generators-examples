import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrdersOrderIdFeedbackBuyer: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersOrderIdFeedbackBuyer: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersOrderIdFeedbackSeller: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersOrderIdFeedbackSeller: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
