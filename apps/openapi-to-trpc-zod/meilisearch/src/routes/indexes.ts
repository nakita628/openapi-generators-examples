import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(0).default(20).exactOptional(),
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
    .input(z.object({ indexUid: z.string() }))
    .output(IndexViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUid: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUid: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        primaryKey: z
          .string()
          .nullable()
          .meta({ description: 'The new primary key of the index' })
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDeleteBatch: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.array(z.any()) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidDocuments: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(0).exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        retrieveVectors: z.boolean().exactOptional(),
        ids: z.array(z.string()).exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(PaginationViewValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidDocuments: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        primaryKey: z.string().exactOptional(),
        csvDelimiter: z.string().default(','),
        body: z.any(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocuments: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        primaryKey: z.string().exactOptional(),
        csvDelimiter: z.string().default(','),
        body: z.any(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidDocuments: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsDelete: t.procedure
    .input(z.object({ indexUid: z.string(), filter: z.any() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsEdit: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        filter: z
          .any()
          .meta({ description: 'A string containing a RHAI function.' })
          .exactOptional(),
        context: z
          .any()
          .meta({ description: 'A string containing a filter expression.' })
          .exactOptional(),
        function: z
          .string()
          .meta({
            description:
              'An object with data Meilisearch should make available for the editing function.',
          }),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidDocumentsFetch: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        offset: z
          .int()
          .min(0)
          .meta({ examples: [150] }),
        limit: z
          .int()
          .min(0)
          .default(20)
          .meta({ examples: [1] }),
        fields: z
          .array(z.string())
          .nullable()
          .meta({ examples: [['title, description']] })
          .exactOptional(),
        retrieveVectors: z.boolean().meta({ examples: [true] }),
        ids: z
          .array(z.string())
          .nullable()
          .meta({ examples: [['cody', 'finn', 'brandy', 'gambit']] })
          .exactOptional(),
        filter: z.any().exactOptional(),
      }),
    )
    .output(PaginationViewValueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidDocumentsDocumentId: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        documentId: z.string(),
        fields: z.array(z.string()).exactOptional(),
        retrieveVectors: z.boolean().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidDocumentsDocumentId: t.procedure
    .input(z.object({ indexUid: z.string(), documentId: z.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidFacetSearch: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        facet_query: z.string().nullable().exactOptional(),
        facet_name: z.string(),
        q: z.string().nullable().exactOptional(),
        vector: z.array(z.float32()).nullable().exactOptional(),
        hybrid: z.xor([z.null(), HybridQuerySchema]).exactOptional(),
        filter: z.any().exactOptional(),
        matching_strategy: MatchingStrategySchema,
        attributes_to_search_on: z.array(z.string()).nullable().exactOptional(),
        ranking_score_threshold: z.xor([z.null(), RankingScoreThresholdSchema]).exactOptional(),
        locales: z.array(LocaleSchema).nullable().exactOptional(),
        exhaustive_facet_count: z.boolean().nullable().exactOptional(),
      }),
    )
    .output(SearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSearch: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        q: z.string().exactOptional(),
        vector: z.array(z.float32()),
        offset: z.int().min(0).default(0),
        limit: z.int().min(0).default(20),
        page: z.int().min(0).exactOptional(),
        hitsPerPage: z.int().min(0).exactOptional(),
        attributesToRetrieve: z.array(z.string()),
        retrieveVectors: z.boolean(),
        attributesToCrop: z.array(z.string()),
        cropLength: z.int().min(0).default(10),
        attributesToHighlight: z.array(z.string()),
        filter: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        distinct: z.string().exactOptional(),
        showMatchesPosition: z.boolean(),
        showRankingScore: z.boolean(),
        showRankingScoreDetails: z.boolean(),
        facets: z.array(z.string()),
        highlightPreTag: z.string().default('<em>'),
        highlightPostTag: z.string().default('</em>'),
        cropMarker: z.string().default('…'),
        matchingStrategy: MatchingStrategySchema,
        attributesToSearchOn: z.array(z.string()),
        hybridEmbedder: z.string().exactOptional(),
        hybridSemanticRatio: z.float32(),
        rankingScoreThreshold: z.float32(),
        locales: z.array(LocaleSchema),
      }),
    )
    .output(SearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidSearch: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        q: z.string().nullable().exactOptional(),
        vector: z.array(z.float32()).nullable().exactOptional(),
        hybrid: z.xor([z.null(), HybridQuerySchema]).exactOptional(),
        offset: z.int().min(0).default(0),
        limit: z.int().min(0).default(20),
        page: z.int().min(0).nullable().exactOptional(),
        hits_per_page: z.int().min(0).nullable().exactOptional(),
        attributes_to_retrieve: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        retrieve_vectors: z.boolean(),
        attributes_to_crop: z.array(z.string()).nullable().exactOptional(),
        crop_length: z.int().min(0).default(10),
        attributes_to_highlight: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        show_matches_position: z.boolean(),
        show_ranking_score: z.boolean(),
        show_ranking_score_details: z.boolean(),
        filter: z.any().exactOptional(),
        sort: z.array(z.string()).nullable().exactOptional(),
        distinct: z.string().nullable().exactOptional(),
        facets: z.array(z.string()).nullable().exactOptional(),
        highlight_pre_tag: z.string().default('<em>'),
        highlight_post_tag: z.string().default('</em>'),
        crop_marker: z.string().default('…'),
        matching_strategy: MatchingStrategySchema,
        attributes_to_search_on: z.array(z.string()).nullable().exactOptional(),
        ranking_score_threshold: z.xor([z.null(), RankingScoreThresholdSchema]).exactOptional(),
        locales: z.array(LocaleSchema).nullable().exactOptional(),
      }),
    )
    .output(SearchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettings: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(SettingsUncheckedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettings: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettings: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        displayedAttributes: z
          .array(z.string())
          .nullable()
          .meta({
            description: 'Fields displayed in the returned documents.',
            examples: [['id', 'title', 'description', 'url']],
          })
          .exactOptional(),
        searchableAttributes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Fields in which to search for matching query words sorted by order of importance.',
            examples: [['title', 'description']],
          })
          .exactOptional(),
        filterableAttributes: z
          .array(FilterableAttributesRuleSchema)
          .nullable()
          .meta({
            description:
              'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
            examples: [['release_date', 'genre']],
          })
          .exactOptional(),
        sortableAttributes: z
          .array(z.string())
          .nullable()
          .meta({
            description: 'Attributes to use when sorting search results.',
            examples: [['release_date']],
          })
          .exactOptional(),
        rankingRules: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
            examples: [['words', 'typo', 'proximity', 'attribute', 'exactness']],
          })
          .exactOptional(),
        stopWords: z
          .array(z.string())
          .nullable()
          .meta({
            description: 'List of words ignored when present in search queries.',
            examples: [['the', 'a', 'them', 'their']],
          })
          .exactOptional(),
        nonSeparatorTokens: z
          .array(z.string())
          .nullable()
          .meta({
            description: 'List of characters not delimiting where one term begins and ends.',
            examples: [[' ', '\n']],
          })
          .exactOptional(),
        separatorTokens: z
          .array(z.string())
          .nullable()
          .meta({
            description: 'List of characters delimiting where one term begins and ends.',
            examples: [['S']],
          })
          .exactOptional(),
        dictionary: z
          .array(z.string())
          .nullable()
          .meta({
            description: 'List of strings Meilisearch should parse as a single term.',
            examples: [['iPhone pro']],
          })
          .exactOptional(),
        synonyms: z
          .record(z.string(), z.array(z.string()))
          .nullable()
          .meta({
            description:
              'List of associated words treated similarly. A word associated to an array of word as synonyms.',
            examples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }],
          })
          .exactOptional(),
        distinctAttribute: z
          .string()
          .nullable()
          .meta({
            description:
              'Search returns documents with distinct (different) values of the given field.',
            examples: ['sku'],
          })
          .exactOptional(),
        proximityPrecision: z
          .string()
          .nullable()
          .meta({
            description: 'Precision level when calculating the proximity ranking rule.',
            examples: ['byAttribute'],
          })
          .exactOptional(),
        typoTolerance: z
          .xor([
            z.null(),
            TypoSettingsSchema.meta({ description: 'Customize typo tolerance feature.' }),
          ])
          .exactOptional(),
        faceting: z
          .xor([z.null(), FacetingSettingsSchema.meta({ description: 'Faceting settings.' })])
          .exactOptional(),
        pagination: z
          .xor([z.null(), PaginationSettingsSchema.meta({ description: 'Pagination settings.' })])
          .exactOptional(),
        embedders: z
          .record(z.string(), SettingEmbeddingSettingsSchema)
          .nullable()
          .meta({ description: 'Embedder required for performing semantic search queries.' })
          .exactOptional(),
        searchCutoffMs: z
          .int()
          .min(0)
          .nullable()
          .meta({ description: 'Maximum duration of a search query.', examples: [50] })
          .exactOptional(),
        localizedAttributes: z
          .array(LocalizedAttributesRuleViewSchema)
          .nullable()
          .meta({ examples: [50] })
          .exactOptional(),
        facetSearch: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        prefixSearch: z.xor([z.null(), PrefixSearchSettingsSchema]).exactOptional(),
        chat: z
          .xor([
            z.null(),
            ChatSettingsSchema.meta({ description: 'Customize the chat prompting.' }),
          ])
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsChat: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(ChatSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsChat: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        description: z.string().nullable().exactOptional(),
        documentTemplate: z
          .string()
          .nullable()
          .meta({
            description:
              'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
          })
          .exactOptional(),
        documentTemplateMaxBytes: z
          .int()
          .min(0)
          .nullable()
          .meta({ description: 'Rendered texts are truncated to this size. Defaults to 400.' })
          .exactOptional(),
        searchParameters: z
          .xor([
            z.null(),
            ChatSearchParamsSchema.meta({
              description: 'The search parameters to use for the LLM.',
            }),
          ])
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsChat: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        description: z.string().nullable().exactOptional(),
        documentTemplate: z
          .string()
          .nullable()
          .meta({
            description:
              'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
          })
          .exactOptional(),
        documentTemplateMaxBytes: z
          .int()
          .min(0)
          .nullable()
          .meta({ description: 'Rendered texts are truncated to this size. Defaults to 400.' })
          .exactOptional(),
        searchParameters: z
          .xor([
            z.null(),
            ChatSearchParamsSchema.meta({
              description: 'The search parameters to use for the LLM.',
            }),
          ])
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDictionary: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDictionary: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDictionary: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.array(z.string()) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDisplayedAttributes: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.array(z.string()) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsDistinctAttribute: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsEmbedders: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.record(z.string(), SettingEmbeddingSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsEmbedders: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.record(z.string(), SettingEmbeddingSettingsSchema),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsEmbedders: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.record(z.string(), SettingEmbeddingSettingsSchema),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFacetSearch: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFaceting: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(FacetingSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFaceting: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        maxValuesPerFacet: z
          .int()
          .min(0)
          .nullable()
          .meta({ examples: [10] })
          .exactOptional(),
        sortFacetValuesBy: z
          .record(z.string(), FacetValuesSortSchema)
          .nullable()
          .meta({ examples: [{ genre: 'count' }] })
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsFaceting: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        maxValuesPerFacet: z
          .int()
          .min(0)
          .nullable()
          .meta({ examples: [10] })
          .exactOptional(),
        sortFacetValuesBy: z
          .record(z.string(), FacetValuesSortSchema)
          .nullable()
          .meta({ examples: [{ genre: 'count' }] })
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(FilterableAttributesRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.array(FilterableAttributesRuleSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsFilterableAttributes: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.array(FilterableAttributesRuleSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(LocalizedAttributesRuleViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.array(LocalizedAttributesRuleViewSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsLocalizedAttributes: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.array(LocalizedAttributesRuleViewSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsNonSeparatorTokens: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsPagination: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(PaginationSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsPagination: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        maxTotalHits: z
          .int()
          .min(0)
          .nullable()
          .meta({ examples: [250] })
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsPagination: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        maxTotalHits: z
          .int()
          .min(0)
          .nullable()
          .meta({ examples: [250] })
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(PrefixSearchSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(z.object({ indexUid: z.string(), body: PrefixSearchSettingsSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsPrefixSearch: t.procedure
    .input(z.object({ indexUid: z.string(), body: PrefixSearchSettingsSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(ProximityPrecisionViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(z.object({ indexUid: z.string(), body: ProximityPrecisionViewSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsProximityPrecision: t.procedure
    .input(z.object({ indexUid: z.string(), body: ProximityPrecisionViewSchema }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsRankingRules: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(RankingRuleViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsRankingRules: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.array(RankingRuleViewSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsRankingRules: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.array(RankingRuleViewSchema) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.int().min(0))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSearchCutoffMs: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.array(z.string()) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSearchableAttributes: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.array(z.string()) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSeparatorTokens: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSortableAttributes: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsStopWords: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.array(z.string()).refine((val) => new Set(val).size === val.length))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsStopWords: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsStopWords: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        body: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsSynonyms: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(z.record(z.string(), z.array(z.string())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndexesIndexUidSettingsSynonyms: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.record(z.string(), z.array(z.string())) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsSynonyms: t.procedure
    .input(z.object({ indexUid: z.string(), body: z.record(z.string(), z.array(z.string())) }))
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(TypoSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        enabled: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        minWordSizeForTypos: z.xor([z.null(), MinWordSizeTyposSettingSchema]).exactOptional(),
        disableOnWords: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ examples: [['iPhone', 'phone']] })
          .exactOptional(),
        disableOnAttributes: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ examples: [['uuid', 'url']] })
          .exactOptional(),
        disableOnNumbers: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIndexesIndexUidSettingsTypoTolerance: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        enabled: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        minWordSizeForTypos: z.xor([z.null(), MinWordSizeTyposSettingSchema]).exactOptional(),
        disableOnWords: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ examples: [['iPhone', 'phone']] })
          .exactOptional(),
        disableOnAttributes: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .meta({ examples: [['uuid', 'url']] })
          .exactOptional(),
        disableOnNumbers: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(SummarizedTaskViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidSimilar: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        id: z.string(),
        offset: z.int().min(0).default(0),
        limit: z.int().min(0).default(20),
        attributes_to_retrieve: z.array(z.string()),
        retrieve_vectors: z.boolean(),
        filter: z.string().exactOptional(),
        show_ranking_score: z.boolean(),
        show_ranking_score_details: z.boolean(),
        ranking_score_threshold: z.float32().exactOptional(),
        embedder: z.string(),
      }),
    )
    .output(SimilarResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexesIndexUidSimilar: t.procedure
    .input(
      z.object({
        indexUid: z.string(),
        id: z.string(),
        offset: z.int().min(0),
        limit: z.int().min(0),
        filter: z.any().exactOptional(),
        embedder: z.string(),
        attributes_to_retrieve: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .nullable()
          .exactOptional(),
        retrieve_vectors: z.boolean(),
        show_ranking_score: z.boolean(),
        show_ranking_score_details: z.boolean(),
        ranking_score_threshold: z.number(),
      }),
    )
    .output(SimilarResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexesIndexUidStats: t.procedure
    .input(z.object({ indexUid: z.string() }))
    .output(IndexStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
