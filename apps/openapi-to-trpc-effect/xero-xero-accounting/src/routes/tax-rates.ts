import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TaxRatesSchema } from '../components'

const t = initTRPC.create()

export const TaxRatesRouter = t.router({
  getTaxRates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaxRatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaxRates: t.procedure
    .input(Schema.toStandardSchemaV1(TaxRatesSchema))
    .output(Schema.toStandardSchemaV1(TaxRatesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxRates: t.procedure
    .input(Schema.toStandardSchemaV1(TaxRatesSchema))
    .output(Schema.toStandardSchemaV1(TaxRatesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxRatesTaxType: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ TaxType: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaxRatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
