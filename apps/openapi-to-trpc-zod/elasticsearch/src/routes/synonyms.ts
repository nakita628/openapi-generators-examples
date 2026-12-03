import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: TypesIdSchema,
        from: z.number().default(0).exactOptional(),
        size: z.number().default(10).exactOptional(),
        search_after: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .number()
          .meta({
            description: 'The total number of synonyms rules that the synonyms set contains.',
          }),
        synonyms_set: z
          .array(SynonymsTypesSynonymRuleReadSchema)
          .meta({ description: 'Synonym rule details.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymsId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        refresh: z.boolean().default(true).exactOptional(),
        append: z.boolean().default(false).exactOptional(),
        synonyms_set: z
          .xor([SynonymsTypesSynonymRuleSchema, z.array(SynonymsTypesSynonymRuleSchema)])
          .meta({ description: 'The synonym rules definitions for the synonyms set.' }),
      }),
    )
    .output(
      z.object({
        result: TypesResultSchema.meta({ description: 'The update operation result.' }),
        reload_analyzers_details: IndicesReloadSearchAnalyzersReloadResultSchema.meta({
          description:
            'Updating a synonyms set can reload the associated analyzers in case refresh is set to true.\nThis information is the analyzers reloading result.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymsId: t.procedure
    .input(z.object({ id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonymsSetIdRuleId: t.procedure
    .input(z.object({ set_id: TypesIdSchema, rule_id: TypesIdSchema }))
    .output(SynonymsTypesSynonymRuleReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSynonymsSetIdRuleId: t.procedure
    .input(
      z.object({
        set_id: TypesIdSchema,
        rule_id: TypesIdSchema,
        refresh: z.boolean().default(true).exactOptional(),
        synonyms: SynonymsTypesSynonymStringSchema.meta({
          description: 'The synonym rule information definition, which must be in Solr format.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/text-analysis/analysis-synonym-graph-tokenfilter#analysis-synonym-graph-define-synonyms',
          },
        }),
      }),
    )
    .output(SynonymsTypesSynonymsUpdateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSynonymsSetIdRuleId: t.procedure
    .input(
      z.object({
        set_id: TypesIdSchema,
        rule_id: TypesIdSchema,
        refresh: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(SynonymsTypesSynonymsUpdateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSynonyms: t.procedure
    .input(
      z.object({
        from: z.number().default(0).exactOptional(),
        size: z.number().default(10).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number().meta({ description: 'The total number of synonyms sets defined.' }),
        results: z
          .array(SynonymsGetSynonymsSetsSynonymsSetItemSchema)
          .meta({
            description:
              'The identifier and total number of defined synonym rules for each synonyms set.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
