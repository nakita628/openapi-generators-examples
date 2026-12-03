import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListOfOrdersSchema, OrderSchema } from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderStatus: Schema.optionalKey(Schema.Literals(['Active', 'Cancelled', 'Completed'])),
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOfOrdersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
