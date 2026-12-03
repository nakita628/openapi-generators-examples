import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getV1Taxes: t.procedure.output(z.array(TaxRatesResponseSchema)).query(() => {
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
    .input(z.object({ taxRateUuid: z.uuid() }))
    .output(TaxRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxesTaxRateUuid: t.procedure
    .input(
      z.object({
        taxRateUuid: z.uuid(),
        default: z.boolean().exactOptional(),
        label: z.string().min(0).max(512).exactOptional(),
        percentage: z.number().max(100).exactOptional(),
      }),
    )
    .output(TaxRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxesTaxRateUuid: t.procedure.input(z.object({ taxRateUuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
