import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AssociationResultsSchema } from '../components'

const t = initTRPC.create()

export const associationRouter = t.router({
  getAssociationBetweenSubjectObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.String,
          subject: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          evidence: Schema.optionalKey(Schema.String),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFindSubjectCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject_category: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          evidence: Schema.optionalKey(Schema.String),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          subject_taxon: Schema.optionalKey(Schema.String),
          object_taxon: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFindSubjectCategoryObjectCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_category: Schema.String,
          subject_category: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          evidence: Schema.optionalKey(Schema.String),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          subject: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
          subject_taxon: Schema.optionalKey(Schema.String),
          object_taxon: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationFromSubject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          evidence: Schema.optionalKey(Schema.String),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          object_taxon: Schema.optionalKey(Schema.String),
          relation: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationToObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          evidence: Schema.optionalKey(Schema.String),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationTypeAssociationType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          association_type: Schema.String,
          rows: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          evidence: Schema.optionalKey(Schema.String),
          unselect_evidence: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          exclude_automatic_assertions: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          use_compact_associations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          subject: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
