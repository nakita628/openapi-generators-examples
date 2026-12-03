import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        }),
      ),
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
    .input(
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })) }),
    )
    .output(TaxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaxesCode: t.procedure
    .input(
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })),
        tax: TaxBaseInputSchema,
      }),
    )
    .output(TaxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaxesCode: t.procedure
    .input(
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['french_standard_vat'] })) }),
    )
    .output(TaxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
