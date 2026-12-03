import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const martRouter = t.router({
  getMartCaseObjectCategoryTaxon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taxon: Schema.String,
          object_category: Schema.String,
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartDiseaseObjectCategoryTaxon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taxon: Schema.String,
          object_category: Schema.String,
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartGeneObjectCategoryTaxon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taxon: Schema.String,
          object_category: Schema.String,
          slim: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartOrthologTaxon1Taxon2: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ taxon2: Schema.String, taxon1: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMartParalogTaxon1Taxon2: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ taxon2: Schema.String, taxon1: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
