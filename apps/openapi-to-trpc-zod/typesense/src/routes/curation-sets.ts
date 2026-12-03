import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CurationExcludeSchema,
  CurationIncludeSchema,
  CurationItemCreateSchemaSchema,
  CurationItemDeleteSchemaSchema,
  CurationItemSchemaSchema,
  CurationRuleSchema,
  CurationSetDeleteSchemaSchema,
  CurationSetSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const curationSetsRouter = t.router({
  getCurationSets: t.procedure.output(z.array(CurationSetSchemaSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCurationSetsCurationSetName: t.procedure
    .input(z.object({ curationSetName: z.string() }))
    .output(CurationSetSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCurationSetsCurationSetName: t.procedure
    .input(
      z.object({
        curationSetName: z.string(),
        items: z
          .array(CurationItemCreateSchemaSchema)
          .meta({ description: 'Array of curation items' }),
        description: z
          .string()
          .meta({ description: 'Optional description for the curation set' })
          .exactOptional(),
      }),
    )
    .output(CurationSetSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCurationSetsCurationSetName: t.procedure
    .input(z.object({ curationSetName: z.string() }))
    .output(CurationSetDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurationSetsCurationSetNameItems: t.procedure
    .input(z.object({ curationSetName: z.string() }))
    .output(z.array(CurationItemSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurationSetsCurationSetNameItemsItemId: t.procedure
    .input(z.object({ curationSetName: z.string(), itemId: z.string() }))
    .output(CurationItemSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCurationSetsCurationSetNameItemsItemId: t.procedure
    .input(
      z.object({
        curationSetName: z.string(),
        itemId: z.string(),
        rule: CurationRuleSchema,
        includes: z
          .array(CurationIncludeSchema)
          .meta({
            description:
              'List of document `id`s that should be included in the search results with their corresponding `position`s.',
          })
          .exactOptional(),
        excludes: z
          .array(CurationExcludeSchema)
          .meta({
            description: 'List of document `id`s that should be excluded from the search results.',
          })
          .exactOptional(),
        filter_by: z
          .string()
          .meta({
            description:
              'A filter by clause that is applied to any search query that matches the curation rule.\n',
          })
          .exactOptional(),
        remove_matched_tokens: z
          .boolean()
          .meta({
            description:
              "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
          })
          .exactOptional(),
        metadata: z
          .object({})
          .meta({
            description:
              'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
          })
          .exactOptional(),
        sort_by: z
          .string()
          .meta({
            description:
              'A sort by clause that is applied to any search query that matches the curation rule.\n',
          })
          .exactOptional(),
        replace_query: z
          .string()
          .meta({
            description:
              'Replaces the current search query with this value, when the search query matches the curation rule.\n',
          })
          .exactOptional(),
        filter_curated_hits: z
          .boolean()
          .meta({
            description:
              'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
          })
          .exactOptional(),
        effective_from_ts: z
          .int()
          .meta({
            description:
              'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
          })
          .exactOptional(),
        effective_to_ts: z
          .int()
          .meta({
            description:
              'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
          })
          .exactOptional(),
        stop_processing: z
          .boolean()
          .meta({
            description:
              'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'ID of the curation item' }).exactOptional(),
        diversity: z
          .object({
            similarity_metric: z
              .array(
                z.object({
                  field: z.string().meta({ description: 'The field to compare.' }),
                  method: z
                    .enum(['equality', 'jaccard', 'vector_distance'])
                    .meta({
                      description: "How the field's values are compared (case-insensitive).",
                    }),
                  weight: z
                    .number()
                    .meta({
                      description: 'Weight of this measure in the combined similarity. Default: 1.',
                    })
                    .exactOptional(),
                }),
              )
              .min(1)
              .meta({
                description: 'The measures that are combined to score how similar two hits are.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.\n',
          })
          .exactOptional(),
      }),
    )
    .output(CurationItemSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCurationSetsCurationSetNameItemsItemId: t.procedure
    .input(z.object({ curationSetName: z.string(), itemId: z.string() }))
    .output(CurationItemDeleteSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
