import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaxesPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxes: t.procedure
    .input(Schema.toStandardSchemaV1(TaxCreateInputSchema))
    .output(Schema.toStandardSchemaV1(TaxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxesCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['french_standard_vat'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaxesCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['french_standard_vat'] }),
          tax: TaxBaseInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaxesCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['french_standard_vat'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
