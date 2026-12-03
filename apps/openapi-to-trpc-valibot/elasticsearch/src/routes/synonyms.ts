import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        id: TypesIdSchema,
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 10),
        search_after: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        count: v.pipe(
          v.number(),
          v.description('The total number of synonyms rules that the synonyms set contains.'),
        ),
        synonyms_set: v.pipe(
          v.array(SynonymsTypesSynonymRuleReadSchema),
          v.description('Synonym rule details.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymsId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        refresh: v.optional(v.boolean(), true),
        append: v.optional(v.boolean(), false),
        synonyms_set: v.pipe(
          v.union([SynonymsTypesSynonymRuleSchema, v.array(SynonymsTypesSynonymRuleSchema)]),
          v.description('The synonym rules definitions for the synonyms set.'),
        ),
      }),
    )
    .output(
      v.object({
        result: v.pipe(TypesResultSchema, v.description('The update operation result.')),
        reload_analyzers_details: v.optional(
          v.pipe(
            IndicesReloadSearchAnalyzersReloadResultSchema,
            v.description(
              'Updating a synonyms set can reload the associated analyzers in case refresh is set to true.\nThis information is the analyzers reloading result.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymsId: t.procedure
    .input(v.object({ id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymsSetIdRuleId: t.procedure
    .input(v.object({ set_id: TypesIdSchema, rule_id: TypesIdSchema }))
    .output(SynonymsTypesSynonymRuleReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymsSetIdRuleId: t.procedure
    .input(
      v.object({
        set_id: TypesIdSchema,
        rule_id: TypesIdSchema,
        refresh: v.optional(v.boolean(), true),
        synonyms: v.pipe(
          SynonymsTypesSynonymStringSchema,
          v.description('The synonym rule information definition, which must be in Solr format.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/text-analysis/analysis-synonym-graph-tokenfilter#analysis-synonym-graph-define-synonyms',
            },
          }),
        ),
      }),
    )
    .output(SynonymsTypesSynonymsUpdateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymsSetIdRuleId: t.procedure
    .input(
      v.object({
        set_id: TypesIdSchema,
        rule_id: TypesIdSchema,
        refresh: v.optional(v.boolean(), true),
      }),
    )
    .output(SynonymsTypesSynonymsUpdateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonyms: t.procedure
    .input(v.object({ from: v.optional(v.number(), 0), size: v.optional(v.number(), 10) }))
    .output(
      v.object({
        count: v.pipe(v.number(), v.description('The total number of synonyms sets defined.')),
        results: v.pipe(
          v.array(SynonymsGetSynonymsSetsSynonymsSetItemSchema),
          v.description(
            'The identifier and total number of defined synonym rules for each synonyms set.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
