import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { OrderListSchema, OrderSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Orders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          periodStart: Schema.optionalKey(Schema.String),
          periodEnd: Schema.optionalKey(Schema.String),
          domain: Schema.optionalKey(Schema.String),
          productGroupId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          paymentProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parentOrderId: Schema.optionalKey(Schema.String),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          sort: Schema.Literals([
            'createdAt',
            '-createdAt',
            'orderId',
            '-orderId',
            'pricing.total',
            '-pricing.total',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('-createdAt'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orderId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
