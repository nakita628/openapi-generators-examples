import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EarningsRateObjectSchema, EarningsRateSchema, EarningsRatesSchema } from '../components'

const t = initTRPC.create()

export const EarningsRatesRouter = t.router({
  getEarningsRates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ page: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EarningsRatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEarningsRates: t.procedure
    .input(Schema.toStandardSchemaV1(EarningsRateSchema))
    .output(Schema.toStandardSchemaV1(EarningsRateObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEarningsRatesEarningsRateID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ EarningsRateID: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EarningsRateObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
