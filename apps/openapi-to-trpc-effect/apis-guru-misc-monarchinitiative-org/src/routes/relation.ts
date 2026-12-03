import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const relationRouter = t.router({
  getRelationUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject_taxon: Schema.optionalKey(Schema.String),
          evidence: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsageBetweenSubjectCategoryObjectCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject_category: Schema.String,
          object_category: Schema.String,
          subject_taxon: Schema.optionalKey(Schema.String),
          evidence: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsagePivot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject_taxon: Schema.optionalKey(Schema.String),
          evidence: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRelationUsagePivotLabel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject_taxon: Schema.optionalKey(Schema.String),
          evidence: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
