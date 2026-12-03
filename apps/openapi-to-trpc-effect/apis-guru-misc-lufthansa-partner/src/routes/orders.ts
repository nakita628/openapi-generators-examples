import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ordersRouter = t.router({
  getOrdersOrdersOrderIDName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ orderID: Schema.String, name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
