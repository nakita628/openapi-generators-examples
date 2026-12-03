import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EarningsOrderObjectSchema, EarningsOrdersSchema } from '../components'

const t = initTRPC.create()

export const EarningsOrdersRouter = t.router({
  getEarningsOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EarningsOrdersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEarningsOrdersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(EarningsOrderObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
