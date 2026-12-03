import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 20),
      }),
    )
    .output(PaginationViewIndexViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexes: t.procedure
    .input(IndexCreateRequestSchema)
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUid: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(IndexViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUid: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUid: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        primaryKey: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The new primary key of the index')),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDeleteBatch: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.array(v.any()) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidDocuments: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        fields: v.optional(v.array(v.string())),
        retrieveVectors: v.optional(v.boolean()),
        ids: v.optional(v.array(v.string())),
        filter: v.optional(v.string()),
      }),
    )
    .output(PaginationViewValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidDocuments: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        primaryKey: v.optional(v.string()),
        csvDelimiter: v.optional(v.string(), ','),
        body: v.any(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocuments: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        primaryKey: v.optional(v.string()),
        csvDelimiter: v.optional(v.string(), ','),
        body: v.any(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidDocuments: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsDelete: t.procedure
    .input(v.object({ indexUid: v.string(), filter: v.any() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsEdit: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        filter: v.optional(v.pipe(v.any(), v.description('A string containing a RHAI function.'))),
        context: v.optional(
          v.pipe(v.any(), v.description('A string containing a filter expression.')),
        ),
        function: v.pipe(
          v.string(),
          v.description(
            'An object with data Meilisearch should make available for the editing function.',
          ),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsFetch: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        offset: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.metadata({ examples: [150] }),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 20),
          v.metadata({ examples: [1] }),
        ),
        fields: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({ examples: [['title, description']] }),
          ),
        ),
        retrieveVectors: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.metadata({ examples: [['cody', 'finn', 'brandy', 'gambit']] }),
          ),
        ),
        filter: v.optional(v.any()),
      }),
    )
    .output(PaginationViewValueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidDocumentsDocumentId: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        documentId: v.string(),
        fields: v.optional(v.array(v.string())),
        retrieveVectors: v.optional(v.boolean()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidDocumentsDocumentId: t.procedure
    .input(v.object({ indexUid: v.string(), documentId: v.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidFacetSearch: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        facet_query: v.optional(v.nullable(v.string())),
        facet_name: v.string(),
        q: v.optional(v.nullable(v.string())),
        vector: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
          ),
        ),
        hybrid: v.optional(v.union([v.null(), HybridQuerySchema])),
        filter: v.optional(v.any()),
        matching_strategy: MatchingStrategySchema,
        attributes_to_search_on: v.optional(v.nullable(v.array(v.string()))),
        ranking_score_threshold: v.optional(v.union([v.null(), RankingScoreThresholdSchema])),
        locales: v.optional(v.nullable(v.array(LocaleSchema))),
        exhaustive_facet_count: v.optional(v.nullable(v.boolean())),
      }),
    )
    .output(SearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSearch: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        q: v.optional(v.string()),
        vector: v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        hitsPerPage: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        attributesToRetrieve: v.array(v.string()),
        retrieveVectors: v.boolean(),
        attributesToCrop: v.array(v.string()),
        cropLength: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 10),
        attributesToHighlight: v.array(v.string()),
        filter: v.optional(v.string()),
        sort: v.optional(v.string()),
        distinct: v.optional(v.string()),
        showMatchesPosition: v.boolean(),
        showRankingScore: v.boolean(),
        showRankingScoreDetails: v.boolean(),
        facets: v.array(v.string()),
        highlightPreTag: v.optional(v.string(), '<em>'),
        highlightPostTag: v.optional(v.string(), '</em>'),
        cropMarker: v.optional(v.string(), '…'),
        matchingStrategy: MatchingStrategySchema,
        attributesToSearchOn: v.array(v.string()),
        hybridEmbedder: v.optional(v.string()),
        hybridSemanticRatio: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        rankingScoreThreshold: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        locales: v.array(LocaleSchema),
      }),
    )
    .output(SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidSearch: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        q: v.optional(v.nullable(v.string())),
        vector: v.optional(
          v.nullable(
            v.array(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
          ),
        ),
        hybrid: v.optional(v.union([v.null(), HybridQuerySchema])),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 20),
        page: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        hits_per_page: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
        attributes_to_retrieve: v.optional(
          v.nullable(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        retrieve_vectors: v.boolean(),
        attributes_to_crop: v.optional(v.nullable(v.array(v.string()))),
        crop_length: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 10),
        attributes_to_highlight: v.optional(
          v.nullable(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        show_matches_position: v.boolean(),
        show_ranking_score: v.boolean(),
        show_ranking_score_details: v.boolean(),
        filter: v.optional(v.any()),
        sort: v.optional(v.nullable(v.array(v.string()))),
        distinct: v.optional(v.nullable(v.string())),
        facets: v.optional(v.nullable(v.array(v.string()))),
        highlight_pre_tag: v.optional(v.string(), '<em>'),
        highlight_post_tag: v.optional(v.string(), '</em>'),
        crop_marker: v.optional(v.string(), '…'),
        matching_strategy: MatchingStrategySchema,
        attributes_to_search_on: v.optional(v.nullable(v.array(v.string()))),
        ranking_score_threshold: v.optional(v.union([v.null(), RankingScoreThresholdSchema])),
        locales: v.optional(v.nullable(v.array(LocaleSchema))),
      }),
    )
    .output(SearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettings: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(SettingsUncheckedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettings: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettings: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        displayedAttributes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Fields displayed in the returned documents.'),
            v.metadata({ examples: [['id', 'title', 'description', 'url']] }),
          ),
        ),
        searchableAttributes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Fields in which to search for matching query words sorted by order of importance.',
            ),
            v.metadata({ examples: [['title', 'description']] }),
          ),
        ),
        filterableAttributes: v.optional(
          v.pipe(
            v.nullable(v.array(FilterableAttributesRuleSchema)),
            v.description(
              'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
            ),
            v.metadata({ examples: [['release_date', 'genre']] }),
          ),
        ),
        sortableAttributes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Attributes to use when sorting search results.'),
            v.metadata({ examples: [['release_date']] }),
          ),
        ),
        rankingRules: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
            ),
            v.metadata({ examples: [['words', 'typo', 'proximity', 'attribute', 'exactness']] }),
          ),
        ),
        stopWords: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('List of words ignored when present in search queries.'),
            v.metadata({ examples: [['the', 'a', 'them', 'their']] }),
          ),
        ),
        nonSeparatorTokens: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('List of characters not delimiting where one term begins and ends.'),
            v.metadata({ examples: [[' ', '\n']] }),
          ),
        ),
        separatorTokens: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('List of characters delimiting where one term begins and ends.'),
            v.metadata({ examples: [['S']] }),
          ),
        ),
        dictionary: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('List of strings Meilisearch should parse as a single term.'),
            v.metadata({ examples: [['iPhone pro']] }),
          ),
        ),
        synonyms: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.array(v.string()))),
            v.description(
              'List of associated words treated similarly. A word associated to an array of word as synonyms.',
            ),
            v.metadata({
              examples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }],
            }),
          ),
        ),
        distinctAttribute: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Search returns documents with distinct (different) values of the given field.',
            ),
            v.metadata({ examples: ['sku'] }),
          ),
        ),
        proximityPrecision: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Precision level when calculating the proximity ranking rule.'),
            v.metadata({ examples: ['byAttribute'] }),
          ),
        ),
        typoTolerance: v.optional(
          v.union([
            v.null(),
            v.pipe(TypoSettingsSchema, v.description('Customize typo tolerance feature.')),
          ]),
        ),
        faceting: v.optional(
          v.union([v.null(), v.pipe(FacetingSettingsSchema, v.description('Faceting settings.'))]),
        ),
        pagination: v.optional(
          v.union([
            v.null(),
            v.pipe(PaginationSettingsSchema, v.description('Pagination settings.')),
          ]),
        ),
        embedders: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), SettingEmbeddingSettingsSchema)),
            v.description('Embedder required for performing semantic search queries.'),
          ),
        ),
        searchCutoffMs: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description('Maximum duration of a search query.'),
            v.metadata({ examples: [50] }),
          ),
        ),
        localizedAttributes: v.optional(
          v.pipe(
            v.nullable(v.array(LocalizedAttributesRuleViewSchema)),
            v.metadata({ examples: [50] }),
          ),
        ),
        facetSearch: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
        prefixSearch: v.optional(v.union([v.null(), PrefixSearchSettingsSchema])),
        chat: v.optional(
          v.union([
            v.null(),
            v.pipe(ChatSettingsSchema, v.description('Customize the chat prompting.')),
          ]),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsChat: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(ChatSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsChat: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        description: v.optional(v.nullable(v.string())),
        documentTemplate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
            ),
          ),
        ),
        documentTemplateMaxBytes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description('Rendered texts are truncated to this size. Defaults to 400.'),
          ),
        ),
        searchParameters: v.optional(
          v.union([
            v.null(),
            v.pipe(
              ChatSearchParamsSchema,
              v.description('The search parameters to use for the LLM.'),
            ),
          ]),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsChat: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        description: v.optional(v.nullable(v.string())),
        documentTemplate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
            ),
          ),
        ),
        documentTemplateMaxBytes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description('Rendered texts are truncated to this size. Defaults to 400.'),
          ),
        ),
        searchParameters: v.optional(
          v.union([
            v.null(),
            v.pipe(
              ChatSearchParamsSchema,
              v.description('The search parameters to use for the LLM.'),
            ),
          ]),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDictionary: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDictionary: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDictionary: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.array(v.string()) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.array(v.string()) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsEmbedders: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(v.record(v.string(), SettingEmbeddingSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsEmbedders: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.record(v.string(), SettingEmbeddingSettingsSchema),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsEmbedders: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.record(v.string(), SettingEmbeddingSettingsSchema),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFaceting: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(FacetingSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFaceting: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        maxValuesPerFacet: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.metadata({ examples: [10] }),
          ),
        ),
        sortFacetValuesBy: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), FacetValuesSortSchema)),
            v.metadata({ examples: [{ genre: 'count' }] }),
          ),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsFaceting: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        maxValuesPerFacet: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.metadata({ examples: [10] }),
          ),
        ),
        sortFacetValuesBy: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), FacetValuesSortSchema)),
            v.metadata({ examples: [{ genre: 'count' }] }),
          ),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(v.array(FilterableAttributesRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.array(FilterableAttributesRuleSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.array(FilterableAttributesRuleSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(v.array(LocalizedAttributesRuleViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.array(LocalizedAttributesRuleViewSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.array(LocalizedAttributesRuleViewSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsPagination: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(PaginationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsPagination: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        maxTotalHits: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.metadata({ examples: [250] }),
          ),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsPagination: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        maxTotalHits: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.metadata({ examples: [250] }),
          ),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(PrefixSearchSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(v.object({ indexUid: v.string(), body: PrefixSearchSettingsSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(v.object({ indexUid: v.string(), body: PrefixSearchSettingsSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(ProximityPrecisionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(v.object({ indexUid: v.string(), body: ProximityPrecisionViewSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(v.object({ indexUid: v.string(), body: ProximityPrecisionViewSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsRankingRules: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(v.array(RankingRuleViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsRankingRules: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.array(RankingRuleViewSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsRankingRules: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.array(RankingRuleViewSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(v.pipe(v.number(), v.integer(), v.minValue(0)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.array(v.string()) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.array(v.string()) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsStopWords: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(
      v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsStopWords: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsStopWords: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        body: v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSynonyms: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(v.record(v.string(), v.array(v.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSynonyms: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.record(v.string(), v.array(v.string())) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSynonyms: t.procedure
    .input(v.object({ indexUid: v.string(), body: v.record(v.string(), v.array(v.string())) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(TypoSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        enabled: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
        minWordSizeForTypos: v.optional(v.union([v.null(), MinWordSizeTyposSettingSchema])),
        disableOnWords: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.metadata({ examples: [['iPhone', 'phone']] }),
          ),
        ),
        disableOnAttributes: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.metadata({ examples: [['uuid', 'url']] }),
          ),
        ),
        disableOnNumbers: v.optional(
          v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        enabled: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
        minWordSizeForTypos: v.optional(v.union([v.null(), MinWordSizeTyposSettingSchema])),
        disableOnWords: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.metadata({ examples: [['iPhone', 'phone']] }),
          ),
        ),
        disableOnAttributes: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.array(v.string()),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.metadata({ examples: [['uuid', 'url']] }),
          ),
        ),
        disableOnNumbers: v.optional(
          v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
        ),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSimilar: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        id: v.string(),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 20),
        attributes_to_retrieve: v.array(v.string()),
        retrieve_vectors: v.boolean(),
        filter: v.optional(v.string()),
        show_ranking_score: v.boolean(),
        show_ranking_score_details: v.boolean(),
        ranking_score_threshold: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        embedder: v.string(),
      }),
    )
    .output(SimilarResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidSimilar: t.procedure
    .input(
      v.object({
        indexUid: v.string(),
        id: v.string(),
        offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
        limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
        filter: v.optional(v.any()),
        embedder: v.string(),
        attributes_to_retrieve: v.optional(
          v.nullable(
            v.pipe(
              v.array(v.string()),
              v.check((input) => new Set(input).size === input.length),
            ),
          ),
        ),
        retrieve_vectors: v.boolean(),
        show_ranking_score: v.boolean(),
        show_ranking_score_details: v.boolean(),
        ranking_score_threshold: v.number(),
      }),
    )
    .output(SimilarResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidStats: t.procedure
    .input(v.object({ indexUid: v.string() }))
    .output(IndexStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
