import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ChatSearchParamsSchema,
  ChatSettingsSchema,
  FacetValuesSortSchema,
  FacetingSettingsSchema,
  FilterableAttributesRuleSchema,
  HybridQuerySchema,
  IndexCreateRequestSchema,
  IndexStatsSchema,
  IndexViewSchema,
  LocaleSchema,
  LocalizedAttributesRuleViewSchema,
  MatchingStrategySchema,
  MinWordSizeTyposSettingSchema,
  PaginationSettingsSchema,
  PaginationViewIndexViewSchema,
  PaginationViewValueSchema,
  PrefixSearchSettingsSchema,
  ProximityPrecisionViewSchema,
  RankingRuleViewSchema,
  RankingScoreThresholdSchema,
  SearchResultSchema,
  SettingEmbeddingSettingsSchema,
  SettingsUncheckedSchema,
  SimilarResultSchema,
  SummarizedTaskViewSchema,
  TypoSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const indexesRouter = t.router({
  getIndexes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginationViewIndexViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexes: t.procedure
    .input(Schema.toStandardSchemaV1(IndexCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(IndexViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          primaryKey: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The new primary key of the index',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDeleteBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, body: Schema.Array(Schema.Unknown) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          retrieveVectors: Schema.optionalKey(Schema.Boolean),
          ids: Schema.optionalKey(Schema.Array(Schema.String)),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginationViewValueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          primaryKey: Schema.optionalKey(Schema.String),
          csvDelimiter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(','))),
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          primaryKey: Schema.optionalKey(Schema.String),
          csvDelimiter: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(','))),
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidDocuments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String, filter: Schema.Unknown })),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          filter: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'A string containing a RHAI function.' }),
          ),
          context: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'A string containing a filter expression.' }),
          ),
          function: Schema.String.annotate({
            description:
              'An object with data Meilisearch should make available for the editing function.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsFetch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            jsonSchemaExamples: [150],
          }),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ jsonSchemaExamples: [1] }),
          fields: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              jsonSchemaExamples: [['title, description']],
            }),
          ),
          retrieveVectors: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              jsonSchemaExamples: [['cody', 'finn', 'brandy', 'gambit']],
            }),
          ),
          filter: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginationViewValueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          documentId: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          retrieveVectors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, documentId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidFacetSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          facet_query: Schema.optionalKey(Schema.NullOr(Schema.String)),
          facet_name: Schema.String,
          q: Schema.optionalKey(Schema.NullOr(Schema.String)),
          vector: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ),
            ),
          ),
          hybrid: Schema.optionalKey(Schema.Union([Schema.Null, HybridQuerySchema])),
          filter: Schema.optionalKey(Schema.Unknown),
          matching_strategy: MatchingStrategySchema,
          attributes_to_search_on: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          ranking_score_threshold: Schema.optionalKey(
            Schema.Union([Schema.Null, RankingScoreThresholdSchema]),
          ),
          locales: Schema.optionalKey(Schema.NullOr(Schema.Array(LocaleSchema))),
          exhaustive_facet_count: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          q: Schema.optionalKey(Schema.String),
          vector: Schema.Array(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          hitsPerPage: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          attributesToRetrieve: Schema.Array(Schema.String),
          retrieveVectors: Schema.Boolean,
          attributesToCrop: Schema.Array(Schema.String),
          cropLength: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          attributesToHighlight: Schema.Array(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          distinct: Schema.optionalKey(Schema.String),
          showMatchesPosition: Schema.Boolean,
          showRankingScore: Schema.Boolean,
          showRankingScoreDetails: Schema.Boolean,
          facets: Schema.Array(Schema.String),
          highlightPreTag: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('<em>'))),
          highlightPostTag: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('</em>'))),
          cropMarker: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('…'))),
          matchingStrategy: MatchingStrategySchema,
          attributesToSearchOn: Schema.Array(Schema.String),
          hybridEmbedder: Schema.optionalKey(Schema.String),
          hybridSemanticRatio: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          rankingScoreThreshold: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          locales: Schema.Array(LocaleSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          q: Schema.optionalKey(Schema.NullOr(Schema.String)),
          vector: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ),
              ),
            ),
          ),
          hybrid: Schema.optionalKey(Schema.Union([Schema.Null, HybridQuerySchema])),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          page: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          hits_per_page: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          attributes_to_retrieve: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())),
          ),
          retrieve_vectors: Schema.Boolean,
          attributes_to_crop: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          crop_length: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          attributes_to_highlight: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())),
          ),
          show_matches_position: Schema.Boolean,
          show_ranking_score: Schema.Boolean,
          show_ranking_score_details: Schema.Boolean,
          filter: Schema.optionalKey(Schema.Unknown),
          sort: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          distinct: Schema.optionalKey(Schema.NullOr(Schema.String)),
          facets: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          highlight_pre_tag: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('<em>'))),
          highlight_post_tag: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('</em>')),
          ),
          crop_marker: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('…'))),
          matching_strategy: MatchingStrategySchema,
          attributes_to_search_on: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          ranking_score_threshold: Schema.optionalKey(
            Schema.Union([Schema.Null, RankingScoreThresholdSchema]),
          ),
          locales: Schema.optionalKey(Schema.NullOr(Schema.Array(LocaleSchema))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(SettingsUncheckedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          displayedAttributes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Fields displayed in the returned documents.',
              jsonSchemaExamples: [['id', 'title', 'description', 'url']],
            }),
          ),
          searchableAttributes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Fields in which to search for matching query words sorted by order of importance.',
              jsonSchemaExamples: [['title', 'description']],
            }),
          ),
          filterableAttributes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(FilterableAttributesRuleSchema)).annotate({
              description:
                'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
              jsonSchemaExamples: [['release_date', 'genre']],
            }),
          ),
          sortableAttributes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Attributes to use when sorting search results.',
              jsonSchemaExamples: [['release_date']],
            }),
          ),
          rankingRules: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
              jsonSchemaExamples: [['words', 'typo', 'proximity', 'attribute', 'exactness']],
            }),
          ),
          stopWords: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'List of words ignored when present in search queries.',
              jsonSchemaExamples: [['the', 'a', 'them', 'their']],
            }),
          ),
          nonSeparatorTokens: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'List of characters not delimiting where one term begins and ends.',
              jsonSchemaExamples: [[' ', '\n']],
            }),
          ),
          separatorTokens: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'List of characters delimiting where one term begins and ends.',
              jsonSchemaExamples: [['S']],
            }),
          ),
          dictionary: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'List of strings Meilisearch should parse as a single term.',
              jsonSchemaExamples: [['iPhone pro']],
            }),
          ),
          synonyms: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.Array(Schema.String))).annotate({
              description:
                'List of associated words treated similarly. A word associated to an array of word as synonyms.',
              jsonSchemaExamples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }],
            }),
          ),
          distinctAttribute: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Search returns documents with distinct (different) values of the given field.',
              jsonSchemaExamples: ['sku'],
            }),
          ),
          proximityPrecision: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Precision level when calculating the proximity ranking rule.',
              jsonSchemaExamples: ['byAttribute'],
            }),
          ),
          typoTolerance: Schema.optionalKey(
            Schema.Union([
              Schema.Null,
              TypoSettingsSchema.annotate({ description: 'Customize typo tolerance feature.' }),
            ]),
          ),
          faceting: Schema.optionalKey(
            Schema.Union([
              Schema.Null,
              FacetingSettingsSchema.annotate({ description: 'Faceting settings.' }),
            ]),
          ),
          pagination: Schema.optionalKey(
            Schema.Union([
              Schema.Null,
              PaginationSettingsSchema.annotate({ description: 'Pagination settings.' }),
            ]),
          ),
          embedders: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, SettingEmbeddingSettingsSchema)).annotate({
              description: 'Embedder required for performing semantic search queries.',
            }),
          ),
          searchCutoffMs: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description: 'Maximum duration of a search query.',
              jsonSchemaExamples: [50],
            }),
          ),
          localizedAttributes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(LocalizedAttributesRuleViewSchema)).annotate({
              jsonSchemaExamples: [50],
            }),
          ),
          facetSearch: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          prefixSearch: Schema.optionalKey(Schema.Union([Schema.Null, PrefixSearchSettingsSchema])),
          chat: Schema.optionalKey(
            Schema.Union([
              Schema.Null,
              ChatSettingsSchema.annotate({ description: 'Customize the chat prompting.' }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsChat: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(ChatSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          documentTemplate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
            }),
          ),
          documentTemplateMaxBytes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description: 'Rendered texts are truncated to this size. Defaults to 400.',
            }),
          ),
          searchParameters: Schema.optionalKey(
            Schema.Union([
              Schema.Null,
              ChatSearchParamsSchema.annotate({
                description: 'The search parameters to use for the LLM.',
              }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          description: Schema.optionalKey(Schema.NullOr(Schema.String)),
          documentTemplate: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
            }),
          ),
          documentTemplateMaxBytes: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({
              description: 'Rendered texts are truncated to this size. Defaults to 400.',
            }),
          ),
          searchParameters: Schema.optionalKey(
            Schema.Union([
              Schema.Null,
              ChatSearchParamsSchema.annotate({
                description: 'The search parameters to use for the LLM.',
              }),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDictionary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDictionary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(Schema.String).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDictionary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(Schema.String).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, body: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, body: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsEmbedders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, SettingEmbeddingSettingsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsEmbedders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Record(Schema.String, SettingEmbeddingSettingsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsEmbedders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Record(Schema.String, SettingEmbeddingSettingsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFaceting: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(FacetingSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFaceting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          maxValuesPerFacet: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({ jsonSchemaExamples: [10] }),
          ),
          sortFacetValuesBy: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, FacetValuesSortSchema)).annotate({
              jsonSchemaExamples: [{ genre: 'count' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsFaceting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          maxValuesPerFacet: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({ jsonSchemaExamples: [10] }),
          ),
          sortFacetValuesBy: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, FacetValuesSortSchema)).annotate({
              jsonSchemaExamples: [{ genre: 'count' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(FilterableAttributesRuleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(FilterableAttributesRuleSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(FilterableAttributesRuleSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(LocalizedAttributesRuleViewSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(LocalizedAttributesRuleViewSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(LocalizedAttributesRuleViewSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(Schema.String).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(Schema.String).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsPagination: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(PaginationSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsPagination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          maxTotalHits: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({ jsonSchemaExamples: [250] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsPagination: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          maxTotalHits: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ).annotate({ jsonSchemaExamples: [250] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(PrefixSearchSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, body: PrefixSearchSettingsSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, body: PrefixSearchSettingsSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProximityPrecisionViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, body: ProximityPrecisionViewSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, body: ProximityPrecisionViewSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsRankingRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RankingRuleViewSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsRankingRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, body: Schema.Array(RankingRuleViewSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsRankingRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, body: Schema.Array(RankingRuleViewSchema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, body: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexUid: Schema.String, body: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(Schema.String).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(Schema.String).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(Schema.String).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(Schema.String).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsStopWords: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String).check(Schema.isUnique())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsStopWords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(Schema.String).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsStopWords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Array(Schema.String).check(Schema.isUnique()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSynonyms: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(Schema.String))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSynonyms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Record(Schema.String, Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSynonyms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          body: Schema.Record(Schema.String, Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(TypoSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          minWordSizeForTypos: Schema.optionalKey(
            Schema.Union([Schema.Null, MinWordSizeTyposSettingSchema]),
          ),
          disableOnWords: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
              jsonSchemaExamples: [['iPhone', 'phone']],
            }),
          ),
          disableOnAttributes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
              jsonSchemaExamples: [['uuid', 'url']],
            }),
          ),
          disableOnNumbers: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          enabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
          minWordSizeForTypos: Schema.optionalKey(
            Schema.Union([Schema.Null, MinWordSizeTyposSettingSchema]),
          ),
          disableOnWords: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
              jsonSchemaExamples: [['iPhone', 'phone']],
            }),
          ),
          disableOnAttributes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
              jsonSchemaExamples: [['uuid', 'url']],
            }),
          ),
          disableOnNumbers: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SummarizedTaskViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          id: Schema.String,
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          attributes_to_retrieve: Schema.Array(Schema.String),
          retrieve_vectors: Schema.Boolean,
          filter: Schema.optionalKey(Schema.String),
          show_ranking_score: Schema.Boolean,
          show_ranking_score_details: Schema.Boolean,
          ranking_score_threshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          embedder: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimilarResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidSimilar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexUid: Schema.String,
          id: Schema.String,
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          filter: Schema.optionalKey(Schema.Unknown),
          embedder: Schema.String,
          attributes_to_retrieve: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())),
          ),
          retrieve_vectors: Schema.Boolean,
          show_ranking_score: Schema.Boolean,
          show_ranking_score_details: Schema.Boolean,
          ranking_score_threshold: Schema.Number,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimilarResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidStats: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ indexUid: Schema.String })))
    .output(Schema.toStandardSchemaV1(IndexStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
