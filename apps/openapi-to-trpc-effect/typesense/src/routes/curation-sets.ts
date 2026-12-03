import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getCurationSets: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(CurationSetSchemaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurationSetsCurationSetName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })))
    .output(Schema.toStandardSchemaV1(CurationSetSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCurationSetsCurationSetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          curationSetName: Schema.String,
          items: Schema.Array(CurationItemCreateSchemaSchema).annotate({
            description: 'Array of curation items',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional description for the curation set' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurationSetSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCurationSetsCurationSetName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })))
    .output(Schema.toStandardSchemaV1(CurationSetDeleteSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurationSetsCurationSetNameItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ curationSetName: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CurationItemSchemaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCurationSetsCurationSetNameItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ curationSetName: Schema.String, itemId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurationItemSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCurationSetsCurationSetNameItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          curationSetName: Schema.String,
          itemId: Schema.String,
          rule: CurationRuleSchema,
          includes: Schema.optionalKey(
            Schema.Array(CurationIncludeSchema).annotate({
              description:
                'List of document `id`s that should be included in the search results with their corresponding `position`s.',
            }),
          ),
          excludes: Schema.optionalKey(
            Schema.Array(CurationExcludeSchema).annotate({
              description:
                'List of document `id`s that should be excluded from the search results.',
            }),
          ),
          filter_by: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A filter by clause that is applied to any search query that matches the curation rule.\n',
            }),
          ),
          remove_matched_tokens: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Indicates whether search query tokens that exist in the curation's rule should be removed from the search query.\n",
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Return a custom JSON object in the Search API response, when this rule is triggered. This can can be used to display a pre-defined message (eg: a promotion banner) on the front-end when a particular rule is triggered.\n',
            }),
          ),
          sort_by: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A sort by clause that is applied to any search query that matches the curation rule.\n',
            }),
          ),
          replace_query: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Replaces the current search query with this value, when the search query matches the curation rule.\n',
            }),
          ),
          filter_curated_hits: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, the filter conditions of the query is applied to the curated records as well. Default: false.\n',
            }),
          ),
          effective_from_ts: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'A Unix timestamp that indicates the date/time from which the curation will be active. You can use this to create rules that start applying from a future point in time.\n',
            }),
          ),
          effective_to_ts: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'A Unix timestamp that indicates the date/time until which the curation will be active. You can use this to create rules that stop applying after a period of time.\n',
            }),
          ),
          stop_processing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, curation processing will stop at the first matching rule. When set to false curation processing will continue and multiple curation actions will be triggered in sequence. Curations are processed in the lexical sort order of their id field.\n',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the curation item' }),
          ),
          diversity: Schema.optionalKey(
            Schema.Struct({
              similarity_metric: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    field: Schema.String.annotate({ description: 'The field to compare.' }),
                    method: Schema.Literals(['equality', 'jaccard', 'vector_distance']).annotate({
                      description: "How the field's values are compared (case-insensitive).",
                    }),
                    weight: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Weight of this measure in the combined similarity. Default: 1.',
                      }),
                    ),
                  }),
                )
                  .check(Schema.isMinLength(1))
                  .annotate({
                    description:
                      'The measures that are combined to score how similar two hits are.',
                  }),
              ),
            }).annotate({
              description:
                'Diversifies the top hits of search queries that match the curation rule, by penalising hits similar to those ranked above them. An empty object turns diversification off. The search param `diversity_lambda` tunes it.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurationItemSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCurationSetsCurationSetNameItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ curationSetName: Schema.String, itemId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CurationItemDeleteSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
