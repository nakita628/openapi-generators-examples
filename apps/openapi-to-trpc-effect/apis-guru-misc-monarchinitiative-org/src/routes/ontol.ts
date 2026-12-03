import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const ontolRouter = t.router({
  getOntolIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ label: Schema.Array(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOntolIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ label: Schema.Array(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntolInformationContentSubjectCategoryObjectCategorySubjectTaxon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject_category: Schema.String,
          object_category: Schema.String,
          subject_taxon: Schema.String,
          evidence: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntolLabeler: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Array(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntolSubgraphOntologyNode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node: Schema.String,
          ontology: Schema.String,
          cnode: Schema.optionalKey(Schema.Array(Schema.String)),
          include_ancestors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          include_descendants: Schema.optionalKey(Schema.Boolean),
          relation: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['subClassOf', 'BFO:0000050'])),
          ),
          include_meta: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOntolSubgraphOntologyNode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node: Schema.String,
          ontology: Schema.String,
          cnode: Schema.optionalKey(Schema.Array(Schema.String)),
          include_ancestors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          include_descendants: Schema.optionalKey(Schema.Boolean),
          relation: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['subClassOf', 'BFO:0000050'])),
          ),
          include_meta: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
