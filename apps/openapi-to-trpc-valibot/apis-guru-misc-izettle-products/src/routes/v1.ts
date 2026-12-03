import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getV1Taxes: t.procedure.output(v.array(TaxRatesResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Taxes: t.procedure
    .input(TaxRatesCreateRequestSchema)
    .output(TaxRatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxesCount: t.procedure.output(TaxRateProductCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TaxesSettings: t.procedure.output(TaxSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1TaxesSettings: t.procedure
    .input(TaxSettingsUpdateRequestSchema)
    .output(TaxSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxesTaxRateUuid: t.procedure
    .input(
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TaxRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxesTaxRateUuid: t.procedure
    .input(
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        default: v.optional(v.boolean()),
        label: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
        percentage: v.optional(v.pipe(v.number(), v.maxValue(100))),
      }),
    )
    .output(TaxRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxesTaxRateUuid: t.procedure
    .input(
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
