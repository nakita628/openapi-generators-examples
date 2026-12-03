import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const agrRouter = t.router({
  getAgrAffectedGenomicModelsTaxonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgrAllelesTaxonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgrExpressionTaxonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgrPhenotypesTaxonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgrVariantsTaxonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgrTaxonId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ taxonId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
