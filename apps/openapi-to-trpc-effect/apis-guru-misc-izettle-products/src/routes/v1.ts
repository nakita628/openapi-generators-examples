import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  TaxRateProductCountResponseSchema,
  TaxRateSchema,
  TaxRatesCreateRequestSchema,
  TaxRatesResponseSchema,
  TaxSettingsResponseSchema,
  TaxSettingsUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Taxes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TaxRatesResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Taxes: t.procedure
    .input(Schema.toStandardSchemaV1(TaxRatesCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(TaxRatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxesCount: t.procedure
    .output(Schema.toStandardSchemaV1(TaxRateProductCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxesSettings: t.procedure
    .output(Schema.toStandardSchemaV1(TaxSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxesSettings: t.procedure
    .input(Schema.toStandardSchemaV1(TaxSettingsUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(TaxSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxesTaxRateUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxRateUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaxRateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxesTaxRateUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taxRateUuid: Schema.String.check(Schema.isUUID()),
          default: Schema.optionalKey(Schema.Boolean),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 512, {
                expected: 'a string of at most 512 characters',
              }),
            ),
          ),
          percentage: Schema.optionalKey(Schema.Number.check(Schema.isLessThanOrEqualTo(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaxRateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxesTaxRateUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxRateUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
