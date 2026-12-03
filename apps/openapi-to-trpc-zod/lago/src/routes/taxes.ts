import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TaxBaseInputSchema,
  TaxCreateInputSchema,
  TaxSchema,
  TaxesPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const taxesRouter = t.router({
  getTaxes: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(TaxesPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxes: t.procedure
    .input(TaxCreateInputSchema)
    .output(TaxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxesCode: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['french_standard_vat'] }) }))
    .output(TaxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaxesCode: t.procedure
    .input(
      z.object({
        code: z.string().meta({ examples: ['french_standard_vat'] }),
        tax: TaxBaseInputSchema,
      }),
    )
    .output(TaxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaxesCode: t.procedure
    .input(z.object({ code: z.string().meta({ examples: ['french_standard_vat'] }) }))
    .output(TaxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
