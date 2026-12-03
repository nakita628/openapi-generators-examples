import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IndicesReloadSearchAnalyzersReloadResultSchema,
  SynonymsGetSynonymsSetsSynonymsSetItemSchema,
  SynonymsTypesSynonymRuleReadSchema,
  SynonymsTypesSynonymRuleSchema,
  SynonymsTypesSynonymStringSchema,
  SynonymsTypesSynonymsUpdateResultSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesIdSchema,
  TypesResultSchema,
} from '../components'

const t = initTRPC.create()

export const synonymsRouter = t.router({
  getSynonymsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search_after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.annotate({
            description: 'The total number of synonyms rules that the synonyms set contains.',
          }),
          synonyms_set: Schema.Array(SynonymsTypesSynonymRuleReadSchema).annotate({
            description: 'Synonym rule details.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          append: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          synonyms_set: Schema.Union([
            SynonymsTypesSynonymRuleSchema,
            Schema.Array(SynonymsTypesSynonymRuleSchema),
          ]).annotate({ description: 'The synonym rules definitions for the synonyms set.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: TypesResultSchema.annotate({ description: 'The update operation result.' }),
          reload_analyzers_details: Schema.optionalKey(
            IndicesReloadSearchAnalyzersReloadResultSchema.annotate({
              description:
                'Updating a synonyms set can reload the associated analyzers in case refresh is set to true.\nThis information is the analyzers reloading result.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymsSetIdRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ set_id: TypesIdSchema, rule_id: TypesIdSchema })),
    )
    .output(Schema.toStandardSchemaV1(SynonymsTypesSynonymRuleReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymsSetIdRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          set_id: TypesIdSchema,
          rule_id: TypesIdSchema,
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          synonyms: SynonymsTypesSynonymStringSchema.annotate({
            description: 'The synonym rule information definition, which must be in Solr format.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/reference/text-analysis/analysis-synonym-graph-tokenfilter#analysis-synonym-graph-define-synonyms',
            },
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SynonymsTypesSynonymsUpdateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymsSetIdRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          set_id: TypesIdSchema,
          rule_id: TypesIdSchema,
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SynonymsTypesSynonymsUpdateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonyms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.annotate({
            description: 'The total number of synonyms sets defined.',
          }),
          results: Schema.Array(SynonymsGetSynonymsSetsSynonymsSetItemSchema).annotate({
            description:
              'The identifier and total number of defined synonym rules for each synonyms set.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
