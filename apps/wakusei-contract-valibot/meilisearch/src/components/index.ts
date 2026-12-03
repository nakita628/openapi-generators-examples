import * as v from 'valibot'

export const ActionSchema = v.picklist([
  '*',
  'search',
  'documents.*',
  'documents.add',
  'documents.get',
  'documents.delete',
  'indexes.*',
  'indexes.create',
  'indexes.get',
  'indexes.update',
  'indexes.delete',
  'indexes.swap',
  'tasks.*',
  'tasks.cancel',
  'tasks.delete',
  'tasks.get',
  'settings.*',
  'settings.get',
  'settings.update',
  'stats.*',
  'stats.get',
  'metrics.*',
  'metrics.get',
  'dumps.*',
  'dumps.create',
  'snapshots.*',
  'snapshots.create',
  'version',
  'keys.create',
  'keys.get',
  'keys.update',
  'keys.delete',
  'experimental.get',
  'experimental.update',
  'network.get',
  'network.update',
  'chatCompletions',
  'chats.*',
  'chats.get',
  'chats.delete',
  'chatsSettings.*',
  'chatsSettings.get',
  'chatsSettings.update',
])

export type ActionSchema = v.InferOutput<typeof ActionSchema>

export const U32Schema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type U32Schema = v.InferOutput<typeof U32Schema>

export const ProgressStepViewSchema = v.object({
  currentStep: v.string(),
  finished: v.pipe(v.number(), v.integer(), v.minValue(0)),
  total: v.pipe(v.number(), v.integer(), v.minValue(0)),
})

export type ProgressStepViewSchema = v.InferOutput<typeof ProgressStepViewSchema>

export const ProgressViewSchema = v.object({
  steps: v.array(ProgressStepViewSchema),
  percentage: v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
})

export type ProgressViewSchema = v.InferOutput<typeof ProgressViewSchema>

export const AttributePatternsSchema = v.object({
  patterns: v.pipe(
    v.array(v.string()),
    v.metadata({ examples: [['title', 'overview_*', 'release_date']] }),
  ),
})

export type AttributePatternsSchema = v.InferOutput<typeof AttributePatternsSchema>

export const FilterFeaturesSchema = v.partial(
  v.strictObject({ equality: v.boolean(), comparison: v.boolean() }),
)

export type FilterFeaturesSchema = v.InferOutput<typeof FilterFeaturesSchema>

export const FilterableAttributesFeaturesSchema = v.partial(
  v.strictObject({ facetSearch: v.boolean(), filter: FilterFeaturesSchema }),
)

export type FilterableAttributesFeaturesSchema = v.InferOutput<
  typeof FilterableAttributesFeaturesSchema
>

export const FilterableAttributesPatternsSchema = v.strictObject({
  attributePatterns: AttributePatternsSchema,
  features: v.optional(FilterableAttributesFeaturesSchema),
})

export type FilterableAttributesPatternsSchema = v.InferOutput<
  typeof FilterableAttributesPatternsSchema
>

export const FilterableAttributesRuleSchema = v.union([
  v.string(),
  FilterableAttributesPatternsSchema,
])

export type FilterableAttributesRuleSchema = v.InferOutput<typeof FilterableAttributesRuleSchema>

export const MinWordSizeTyposSettingSchema = v.partial(
  v.strictObject({
    oneTypo: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.metadata({ examples: [5] }),
    ),
    twoTypos: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.metadata({ examples: [9] }),
    ),
  }),
)

export type MinWordSizeTyposSettingSchema = v.InferOutput<typeof MinWordSizeTyposSettingSchema>

export const TypoSettingsSchema = v.partial(
  v.strictObject({
    enabled: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
    minWordSizeForTypos: v.union([v.null(), MinWordSizeTyposSettingSchema]),
    disableOnWords: v.pipe(
      v.nullable(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.metadata({ examples: [['iPhone', 'phone']] }),
    ),
    disableOnAttributes: v.pipe(
      v.nullable(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      v.metadata({ examples: [['uuid', 'url']] }),
    ),
    disableOnNumbers: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
  }),
)

export type TypoSettingsSchema = v.InferOutput<typeof TypoSettingsSchema>

export const FacetValuesSortSchema = v.picklist(['alpha', 'count'])

export type FacetValuesSortSchema = v.InferOutput<typeof FacetValuesSortSchema>

export const FacetingSettingsSchema = v.partial(
  v.strictObject({
    maxValuesPerFacet: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.metadata({ examples: [10] }),
    ),
    sortFacetValuesBy: v.pipe(
      v.nullable(v.record(v.string(), FacetValuesSortSchema)),
      v.metadata({ examples: [{ genre: 'count' }] }),
    ),
  }),
)

export type FacetingSettingsSchema = v.InferOutput<typeof FacetingSettingsSchema>

export const PaginationSettingsSchema = v.partial(
  v.strictObject({
    maxTotalHits: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.metadata({ examples: [250] }),
    ),
  }),
)

export type PaginationSettingsSchema = v.InferOutput<typeof PaginationSettingsSchema>

export const EmbedderSourceSchema = v.picklist([
  'openAi',
  'huggingFace',
  'ollama',
  'userProvided',
  'rest',
  'composite',
])

export type EmbedderSourceSchema = v.InferOutput<typeof EmbedderSourceSchema>

export const OverridePoolingSchema = v.picklist(['useModel', 'forceCls', 'forceMean'])

export type OverridePoolingSchema = v.InferOutput<typeof OverridePoolingSchema>

export const SubEmbeddingSettingsSchema = v.partial(
  v.strictObject({
    source: v.union([
      v.null(),
      v.pipe(
        EmbedderSourceSchema,
        v.description(
          'The source used to provide the embeddings.\n\nWhich embedder parameters are available and mandatory is determined by the value of this setting.\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- Defaults to `openAi`',
        ),
      ),
    ]),
    model: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
      ),
    ),
    revision: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
      ),
    ),
    pooling: v.union([
      v.null(),
      v.pipe(
        OverridePoolingSchema,
        v.description(
          'The pooling method to use.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- Defaults to `useModel`\n\n# Compatibility Note\n\n- Embedders created before this parameter was available default to `forceMean` to preserve the existing behavior.',
        ),
      ),
    ]),
    apiKey: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
      ),
    ),
    dimensions: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
      ),
    ),
    documentTemplate: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
      ),
    ),
    documentTemplateMaxBytes: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
      ),
    ),
    url: v.pipe(
      v.nullable(v.string()),
      v.description(
        'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
      ),
    ),
    request: v.pipe(
      v.any(),
      v.description(
        'Template request to send to the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
      ),
    ),
    response: v.pipe(
      v.any(),
      v.description(
        'Template response indicating how to find the embeddings in the response from the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
      ),
    ),
    headers: v.pipe(
      v.nullable(v.record(v.string(), v.string())),
      v.description(
        'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
      ),
    ),
  }),
)

export type SubEmbeddingSettingsSchema = v.InferOutput<typeof SubEmbeddingSettingsSchema>

export const DistributionShiftSchema = v.pipe(
  v.object({
    current_mean: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Value where the results are "packed".\n\nSimilarity scores are translated so that they are packed around 0.5 instead',
      ),
    ),
    current_sigma: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'standard deviation of a similarity score.\n\nSet below 0.4 to make the results less packed around the mean, and above 0.4 to make them more packed.',
      ),
    ),
  }),
  v.description(
    'Describes the mean and sigma of distribution of embedding similarity in the embedding space.\n\nThe intended use is to make the similarity score more comparable to the regular ranking score.\nThis allows to correct effects where results are too "packed" around a certain value.',
  ),
)

export type DistributionShiftSchema = v.InferOutput<typeof DistributionShiftSchema>

export const SettingEmbeddingSettingsSchema = v.pipe(
  v.partial(
    v.object({
      inner: v.union([
        v.null(),
        v.partial(
          v.strictObject({
            source: v.union([
              v.null(),
              v.pipe(
                EmbedderSourceSchema,
                v.description(
                  'The source used to provide the embeddings.\n\nWhich embedder parameters are available and mandatory is determined by the value of this setting.\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- Defaults to `openAi`',
                ),
              ),
            ]),
            model: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The name of the model to use.\n\n# Mandatory\n\n- This parameter is mandatory for source `ollama`\n\n# Availability\n\n- This parameter is available for sources `openAi`, `huggingFace`, `ollama`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings.\n\n# Defaults\n\n- For source `openAi`, defaults to `text-embedding-3-small`\n- For source `huggingFace`, defaults to `BAAI/bge-base-en-v1.5`',
              ),
            ),
            revision: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The revision (commit SHA1) of the model to use.\n\nIf unspecified, Meilisearch picks the latest revision of the model.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- When `model` is set to default, defaults to `617ca489d9e86b49b8167676d8220688b99db36e`\n- Otherwise, defaults to `null`',
              ),
            ),
            pooling: v.union([
              v.null(),
              v.pipe(
                OverridePoolingSchema,
                v.description(
                  'The pooling method to use.\n\n# Availability\n\n- This parameter is available for source `huggingFace`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings\n\n# Defaults\n\n- Defaults to `useModel`\n\n# Compatibility Note\n\n- Embedders created before this parameter was available default to `forceMean` to preserve the existing behavior.',
                ),
              ),
            ]),
            apiKey: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The API key to pass to the remote embedder while making requests.\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the key is read from `OPENAI_API_KEY`, then `MEILI_OPENAI_API_KEY`.\n- For other sources, no bearer token is sent if this parameter is not set.\n\n# Note\n\n- This setting is partially hidden when returned by the settings',
              ),
            ),
            dimensions: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The expected dimensions of the embeddings produced by this embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `userProvided`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama`, `rest`, `userProvided`\n\n# 🔄 Reindexing\n\n- 🏗️ When the source is `openAi`, changing the value of this parameter always regenerates embeddings\n- 🌱 For other sources, changing the value of this parameter never regenerates embeddings\n\n# Defaults\n\n- For source `openAi`, the dimensions is the maximum allowed by the model.\n- For sources `ollama` and `rest`, the dimensions are inferred by embedding a sample text.',
              ),
            ),
            binaryQuantized: v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'Whether to binary quantize the embeddings of this embedder.\n\nBinary quantized embeddings are smaller than regular embeddings, which improves\ndisk usage and retrieval speed, at the cost of relevancy.\n\n# Availability\n\n- This parameter is available for all embedders\n\n# 🔄 Reindexing\n\n- 🏗️ When set to `true`, embeddings are not regenerated, but they are binary quantized, which takes time.\n\n# Defaults\n\n- Defaults to `false`\n\n# Note\n\nAs binary quantization is a destructive operation, it is not possible to disable again this setting after\nfirst enabling it. If you are unsure of whether the performance-relevancy tradeoff is right for you,\nwe recommend to use this parameter on a test index first.',
              ),
            ),
            documentTemplate: v.pipe(
              v.nullable(v.boolean()),
              v.description(
                'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest\n\n# 🔄 Reindexing\n\n- 🏗️ When modified, embeddings are regenerated for documents whose rendering through the template produces a different text.',
              ),
            ),
            documentTemplateMaxBytes: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
              v.description(
                'Rendered texts are truncated to this size.\n\n# Availability\n\n- This parameter is available for source `openAi`, `huggingFace`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ When increased, embeddings are regenerated for documents whose rendering through the template produces a different text.\n- 🌱 When decreased, embeddings are never regenerated\n\n# Default\n\n- Defaults to 400',
              ),
            ),
            url: v.pipe(
              v.nullable(v.string()),
              v.description(
                'URL to reach the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `openAi`, `ollama` and `rest`\n\n# 🔄 Reindexing\n\n- 🌱 When modified for source `openAi`, embeddings are never regenerated\n- 🏗️ When modified for sources `ollama` and `rest`, embeddings are always regenerated',
              ),
            ),
            request: v.pipe(
              v.any(),
              v.description(
                'Template request to send to the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
              ),
            ),
            response: v.pipe(
              v.any(),
              v.description(
                'Template response indicating how to find the embeddings in the response from the remote embedder.\n\n# Mandatory\n\n- This parameter is mandatory for source `rest`\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🏗️ Changing the value of this parameter always regenerates embeddings',
              ),
            ),
            headers: v.pipe(
              v.nullable(v.record(v.string(), v.string())),
              v.description(
                'Additional headers to send to the remote embedder.\n\n# Availability\n\n- This parameter is available for source `rest`\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
              ),
            ),
            searchEmbedder: v.union([v.null(), SubEmbeddingSettingsSchema]),
            indexingEmbedder: v.union([v.null(), SubEmbeddingSettingsSchema]),
            distribution: v.union([
              v.null(),
              v.pipe(
                DistributionShiftSchema,
                v.description(
                  'Affine transformation applied to the semantic score to make it more comparable to the ranking score.\n\n# Availability\n\n- This parameter is available for all embedders\n\n# 🔄 Reindexing\n\n- 🌱 Changing the value of this parameter never regenerates embeddings',
                ),
              ),
            ]),
          }),
        ),
      ]),
    }),
  ),
  v.description(
    '"Technical" type that is required due to utoipa.\n\nWe did not find a way to implement [`utoipa::ToSchema`] for the [`Setting`] enum,\nbut most types can use the `value_type` macro parameter to workaround that issue.\n\nHowever that type is used in the settings route, including through the macro that auto-generate\nall the settings route, so we can\'t remap the `value_type`.',
  ),
)

export type SettingEmbeddingSettingsSchema = v.InferOutput<typeof SettingEmbeddingSettingsSchema>

export const LocaleSchema = v.picklist([
  'af',
  'ak',
  'am',
  'ar',
  'az',
  'be',
  'bn',
  'bg',
  'ca',
  'cs',
  'da',
  'de',
  'el',
  'en',
  'eo',
  'et',
  'fi',
  'fr',
  'gu',
  'he',
  'hi',
  'hr',
  'hu',
  'hy',
  'id',
  'it',
  'jv',
  'ja',
  'kn',
  'ka',
  'km',
  'ko',
  'la',
  'lv',
  'lt',
  'ml',
  'mr',
  'mk',
  'my',
  'ne',
  'nl',
  'nb',
  'or',
  'pa',
  'fa',
  'pl',
  'pt',
  'ro',
  'ru',
  'si',
  'sk',
  'sl',
  'sn',
  'es',
  'sr',
  'sv',
  'ta',
  'te',
  'tl',
  'th',
  'tk',
  'tr',
  'uk',
  'ur',
  'uz',
  'vi',
  'yi',
  'zh',
  'zu',
  'afr',
  'aka',
  'amh',
  'ara',
  'aze',
  'bel',
  'ben',
  'bul',
  'cat',
  'ces',
  'dan',
  'deu',
  'ell',
  'eng',
  'epo',
  'est',
  'fin',
  'fra',
  'guj',
  'heb',
  'hin',
  'hrv',
  'hun',
  'hye',
  'ind',
  'ita',
  'jav',
  'jpn',
  'kan',
  'kat',
  'khm',
  'kor',
  'lat',
  'lav',
  'lit',
  'mal',
  'mar',
  'mkd',
  'mya',
  'nep',
  'nld',
  'nob',
  'ori',
  'pan',
  'pes',
  'pol',
  'por',
  'ron',
  'rus',
  'sin',
  'slk',
  'slv',
  'sna',
  'spa',
  'srp',
  'swe',
  'tam',
  'tel',
  'tgl',
  'tha',
  'tuk',
  'tur',
  'ukr',
  'urd',
  'uzb',
  'vie',
  'yid',
  'zho',
  'zul',
  'cmn',
])

export type LocaleSchema = v.InferOutput<typeof LocaleSchema>

export const LocalizedAttributesRuleViewSchema = v.object({
  attributePatterns: AttributePatternsSchema,
  locales: v.array(LocaleSchema),
})

export type LocalizedAttributesRuleViewSchema = v.InferOutput<
  typeof LocalizedAttributesRuleViewSchema
>

export const PrefixSearchSettingsSchema = v.picklist(['indexingTime', 'disabled'])

export type PrefixSearchSettingsSchema = v.InferOutput<typeof PrefixSearchSettingsSchema>

export const HybridQuerySchema = v.object({
  semanticRatio: v.optional(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  embedder: v.string(),
})

export type HybridQuerySchema = v.InferOutput<typeof HybridQuerySchema>

export const MatchingStrategySchema = v.pipe(
  v.picklist(['last', 'all', 'frequency']),
  v.description(
    'This is unfortunately a duplication of the struct in <meilisearch/src/search/mod.rs>.\nThe reason why it is duplicated is because milli cannot depend on meilisearch. It would be cyclic imports.',
  ),
)

export type MatchingStrategySchema = v.InferOutput<typeof MatchingStrategySchema>

export const RankingScoreThresholdSchema = v.number()

export type RankingScoreThresholdSchema = v.InferOutput<typeof RankingScoreThresholdSchema>

export const ChatSearchParamsSchema = v.partial(
  v.strictObject({
    hybrid: v.union([v.null(), HybridQuerySchema]),
    limit: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
    sort: v.nullable(v.array(v.string())),
    distinct: v.nullable(v.string()),
    matchingStrategy: v.union([v.null(), MatchingStrategySchema]),
    attributesToSearchOn: v.nullable(v.array(v.string())),
    rankingScoreThreshold: v.union([v.null(), RankingScoreThresholdSchema]),
  }),
)

export type ChatSearchParamsSchema = v.InferOutput<typeof ChatSearchParamsSchema>

export const ChatSettingsSchema = v.partial(
  v.strictObject({
    description: v.nullable(v.string()),
    documentTemplate: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A liquid template used to render documents to a text that can be embedded.\n\nMeillisearch interpolates the template for each document and sends the resulting text to the embedder.\nThe embedder then generates document vectors based on this text.',
      ),
    ),
    documentTemplateMaxBytes: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('Rendered texts are truncated to this size. Defaults to 400.'),
    ),
    searchParameters: v.union([
      v.null(),
      v.pipe(ChatSearchParamsSchema, v.description('The search parameters to use for the LLM.')),
    ]),
  }),
)

export type ChatSettingsSchema = v.InferOutput<typeof ChatSettingsSchema>

export const SettingsUncheckedSchema = v.pipe(
  v.partial(
    v.strictObject({
      displayedAttributes: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Fields displayed in the returned documents.'),
        v.metadata({ examples: [['id', 'title', 'description', 'url']] }),
      ),
      searchableAttributes: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Fields in which to search for matching query words sorted by order of importance.',
        ),
        v.metadata({ examples: [['title', 'description']] }),
      ),
      filterableAttributes: v.pipe(
        v.nullable(v.array(FilterableAttributesRuleSchema)),
        v.description(
          'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
        ),
        v.metadata({ examples: [['release_date', 'genre']] }),
      ),
      sortableAttributes: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Attributes to use when sorting search results.'),
        v.metadata({ examples: [['release_date']] }),
      ),
      rankingRules: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
        ),
        v.metadata({ examples: [['words', 'typo', 'proximity', 'attribute', 'exactness']] }),
      ),
      stopWords: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of words ignored when present in search queries.'),
        v.metadata({ examples: [['the', 'a', 'them', 'their']] }),
      ),
      nonSeparatorTokens: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of characters not delimiting where one term begins and ends.'),
        v.metadata({ examples: [[' ', '\n']] }),
      ),
      separatorTokens: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of characters delimiting where one term begins and ends.'),
        v.metadata({ examples: [['S']] }),
      ),
      dictionary: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of strings Meilisearch should parse as a single term.'),
        v.metadata({ examples: [['iPhone pro']] }),
      ),
      synonyms: v.pipe(
        v.nullable(v.record(v.string(), v.array(v.string()))),
        v.description(
          'List of associated words treated similarly. A word associated to an array of word as synonyms.',
        ),
        v.metadata({ examples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }] }),
      ),
      distinctAttribute: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Search returns documents with distinct (different) values of the given field.',
        ),
        v.metadata({ examples: ['sku'] }),
      ),
      proximityPrecision: v.pipe(
        v.nullable(v.string()),
        v.description('Precision level when calculating the proximity ranking rule.'),
        v.metadata({ examples: ['byAttribute'] }),
      ),
      typoTolerance: v.union([
        v.null(),
        v.pipe(TypoSettingsSchema, v.description('Customize typo tolerance feature.')),
      ]),
      faceting: v.union([
        v.null(),
        v.pipe(FacetingSettingsSchema, v.description('Faceting settings.')),
      ]),
      pagination: v.union([
        v.null(),
        v.pipe(PaginationSettingsSchema, v.description('Pagination settings.')),
      ]),
      embedders: v.pipe(
        v.nullable(v.record(v.string(), SettingEmbeddingSettingsSchema)),
        v.description('Embedder required for performing semantic search queries.'),
      ),
      searchCutoffMs: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Maximum duration of a search query.'),
        v.metadata({ examples: [50] }),
      ),
      localizedAttributes: v.pipe(
        v.nullable(v.array(LocalizedAttributesRuleViewSchema)),
        v.metadata({ examples: [50] }),
      ),
      facetSearch: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
      prefixSearch: v.union([v.null(), PrefixSearchSettingsSchema]),
      chat: v.union([
        v.null(),
        v.pipe(ChatSettingsSchema, v.description('Customize the chat prompting.')),
      ]),
    }),
  ),
  v.description(
    'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
  ),
)

export type SettingsUncheckedSchema = v.InferOutput<typeof SettingsUncheckedSchema>

export const IndexSwapSchema = v.object({ indexes: v.tuple([v.string(), v.string()]) })

export type IndexSwapSchema = v.InferOutput<typeof IndexSwapSchema>

export const DetailsViewSchema = v.intersect([
  v.union([
    v.null(),
    v.pipe(
      SettingsUncheckedSchema,
      v.description(
        '[Learn more about the settings in this guide](https://www.meilisearch.com/docs/reference/api/settings).',
      ),
    ),
  ]),
  v.partial(
    v.object({
      receivedDocuments: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Number of documents received for documentAdditionOrUpdate task.'),
      ),
      indexedDocuments: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Number of documents finally indexed for documentAdditionOrUpdate task or a documentAdditionOrUpdate batch of tasks.',
        ),
      ),
      editedDocuments: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Number of documents edited for editDocumentByFunction task.'),
      ),
      primaryKey: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Value for the primaryKey field encountered if any for indexCreation or indexUpdate task.',
        ),
      ),
      providedIds: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Number of provided document ids for the documentDeletion task.'),
      ),
      deletedDocuments: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Number of documents finally deleted for documentDeletion and indexDeletion tasks.',
        ),
      ),
      matchedTasks: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'Number of tasks that match the request for taskCancelation or taskDeletion tasks.',
        ),
      ),
      canceledTasks: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Number of tasks canceled for taskCancelation.'),
      ),
      deletedTasks: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Number of tasks deleted for taskDeletion.'),
      ),
      originalFilter: v.pipe(
        v.nullable(v.string()),
        v.description('Original filter query for taskCancelation or taskDeletion tasks.'),
      ),
      dumpUid: v.pipe(
        v.nullable(v.string()),
        v.description('Identifier generated for the dump for dumpCreation task.'),
      ),
      context: v.nullable(v.object({})),
      function: v.nullable(v.string()),
      swaps: v.nullable(v.array(IndexSwapSchema)),
      upgradeFrom: v.nullable(v.string()),
      upgradeTo: v.nullable(v.string()),
    }),
  ),
])

export type DetailsViewSchema = v.InferOutput<typeof DetailsViewSchema>

export const BatchStatsSchema = v.object({
  totalNbTasks: U32Schema,
  status: v.pipe(
    v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))),
    v.check((input) =>
      Object.keys(input).every((key) =>
        ['enqueued', 'processing', 'succeeded', 'failed', 'canceled'].includes(key),
      ),
    ),
  ),
  types: v.pipe(
    v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))),
    v.check((input) =>
      Object.keys(input).every((key) =>
        [
          'documentAdditionOrUpdate',
          'documentEdition',
          'documentDeletion',
          'settingsUpdate',
          'indexCreation',
          'indexDeletion',
          'indexUpdate',
          'indexSwap',
          'taskCancelation',
          'taskDeletion',
          'dumpCreation',
          'snapshotCreation',
          'upgradeDatabase',
        ].includes(key),
      ),
    ),
  ),
  indexUids: v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))),
  progressTrace: v.optional(v.record(v.string(), v.any())),
  writeChannelCongestion: v.optional(v.nullable(v.record(v.string(), v.any()))),
  internalDatabaseSizes: v.optional(v.record(v.string(), v.any())),
})

export type BatchStatsSchema = v.InferOutput<typeof BatchStatsSchema>

export const BatchViewSchema = v.object({
  uid: U32Schema,
  progress: v.optional(v.union([v.null(), ProgressViewSchema])),
  details: DetailsViewSchema,
  stats: BatchStatsSchema,
  duration: v.optional(v.nullable(v.string())),
  startedAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  finishedAt: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  batchStrategy: v.optional(v.string()),
})

export type BatchViewSchema = v.InferOutput<typeof BatchViewSchema>

export const AllBatchesSchema = v.object({
  results: v.array(BatchViewSchema),
  total: v.pipe(v.number(), v.integer(), v.minValue(0)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
  from: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
  next: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
})

export type AllBatchesSchema = v.InferOutput<typeof AllBatchesSchema>

export const StatusSchema = v.pipe(
  v.picklist(['enqueued', 'processing', 'succeeded', 'failed', 'canceled']),
  v.description('The status of a task.'),
  v.metadata({ examples: ['processing'] }),
)

export type StatusSchema = v.InferOutput<typeof StatusSchema>

export const KindSchema = v.pipe(
  v.picklist([
    'documentAdditionOrUpdate',
    'documentEdition',
    'documentDeletion',
    'settingsUpdate',
    'indexCreation',
    'indexDeletion',
    'indexUpdate',
    'indexSwap',
    'taskCancelation',
    'taskDeletion',
    'dumpCreation',
    'snapshotCreation',
    'upgradeDatabase',
  ]),
  v.description('The type of the task.'),
  v.metadata({
    examples: [
      [
        'documentAdditionOrUpdate',
        'documentEdition',
        'documentDeletion',
        'settingsUpdate',
        'indexCreation',
        'indexDeletion',
        'indexUpdate',
        'indexSwap',
        'taskCancelation',
        'taskDeletion',
        'dumpCreation',
        'snapshotCreation',
        'upgradeDatabase',
      ],
    ],
  }),
)

export type KindSchema = v.InferOutput<typeof KindSchema>

export const CodeSchema = v.picklist([
  'api_key_already_exists',
  'api_key_not_found',
  'bad_parameter',
  'bad_request',
  'database_size_limit_reached',
  'document_not_found',
  'dump_already_processing',
  'dump_not_found',
  'dump_process_failed',
  'duplicate_index_found',
  'immutable_api_key_actions',
  'immutable_api_key_created_at',
  'immutable_api_key_expires_at',
  'immutable_api_key_indexes',
  'immutable_api_key_key',
  'immutable_api_key_uid',
  'immutable_api_key_updated_at',
  'immutable_index_created_at',
  'immutable_index_uid',
  'immutable_index_updated_at',
  'index_already_exists',
  'index_creation_failed',
  'index_not_found',
  'index_primary_key_already_exists',
  'index_primary_key_multiple_candidates_found',
  'index_primary_key_no_candidate_found',
  'internal',
  'invalid_api_key',
  'invalid_api_key_actions',
  'invalid_api_key_description',
  'invalid_api_key_expires_at',
  'invalid_api_key_indexes',
  'invalid_api_key_limit',
  'invalid_api_key_name',
  'invalid_api_key_offset',
  'invalid_api_key_uid',
  'invalid_content_type',
  'invalid_document_csv_delimiter',
  'invalid_document_fields',
  'invalid_document_retrieve_vectors',
  'missing_document_filter',
  'missing_document_edition_function',
  'invalid_document_filter',
  'invalid_document_geo_field',
  'invalid_vector_dimensions',
  'invalid_vectors_type',
  'invalid_document_id',
  'invalid_document_ids',
  'invalid_document_limit',
  'invalid_document_offset',
  'invalid_search_embedder',
  'invalid_similar_embedder',
  'invalid_search_hybrid_query',
  'invalid_index_limit',
  'invalid_index_offset',
  'invalid_index_primary_key',
  'invalid_index_uid',
  'invalid_multi_search_facets',
  'invalid_multi_search_facets_by_index',
  'invalid_multi_search_facet_order',
  'invalid_multi_search_federated',
  'invalid_multi_search_federation_options',
  'invalid_multi_search_max_values_per_facet',
  'invalid_multi_search_merge_facets',
  'invalid_multi_search_query_facets',
  'invalid_multi_search_query_pagination',
  'invalid_multi_search_query_ranking_rules',
  'invalid_multi_search_query_position',
  'invalid_multi_search_remote',
  'invalid_multi_search_weight',
  'invalid_network_remotes',
  'invalid_network_self',
  'invalid_network_search_api_key',
  'invalid_network_url',
  'invalid_search_attributes_to_search_on',
  'invalid_search_attributes_to_crop',
  'invalid_search_attributes_to_highlight',
  'invalid_similar_attributes_to_retrieve',
  'invalid_similar_retrieve_vectors',
  'invalid_search_attributes_to_retrieve',
  'invalid_search_ranking_score_threshold',
  'invalid_similar_ranking_score_threshold',
  'invalid_search_retrieve_vectors',
  'invalid_search_crop_length',
  'invalid_search_crop_marker',
  'invalid_search_facets',
  'invalid_search_semantic_ratio',
  'invalid_search_locales',
  'invalid_facet_search_exhaustive_facet_count',
  'invalid_facet_search_facet_name',
  'invalid_similar_id',
  'invalid_search_filter',
  'invalid_similar_filter',
  'invalid_search_highlight_post_tag',
  'invalid_search_highlight_pre_tag',
  'invalid_search_hits_per_page',
  'invalid_similar_limit',
  'invalid_search_limit',
  'invalid_search_matching_strategy',
  'invalid_similar_offset',
  'invalid_search_offset',
  'invalid_search_page',
  'invalid_search_q',
  'invalid_facet_search_query',
  'invalid_facet_search_name',
  'facet_search_disabled',
  'invalid_search_vector',
  'invalid_search_show_matches_position',
  'invalid_search_show_ranking_score',
  'invalid_similar_show_ranking_score',
  'invalid_search_show_ranking_score_details',
  'invalid_similar_show_ranking_score_details',
  'invalid_search_sort',
  'invalid_search_distinct',
  'invalid_settings_displayed_attributes',
  'invalid_settings_distinct_attribute',
  'invalid_settings_proximity_precision',
  'invalid_settings_facet_search',
  'invalid_settings_prefix_search',
  'invalid_settings_faceting',
  'invalid_settings_filterable_attributes',
  'invalid_settings_pagination',
  'invalid_settings_search_cutoff_ms',
  'invalid_settings_embedders',
  'invalid_settings_ranking_rules',
  'invalid_settings_searchable_attributes',
  'invalid_settings_sortable_attributes',
  'invalid_settings_stop_words',
  'invalid_settings_non_separator_tokens',
  'invalid_settings_separator_tokens',
  'invalid_settings_dictionary',
  'invalid_settings_synonyms',
  'invalid_settings_typo_tolerance',
  'invalid_settings_localized_attributes',
  'invalid_state',
  'invalid_store_file',
  'invalid_swap_duplicate_index_found',
  'invalid_swap_indexes',
  'invalid_task_after_enqueued_at',
  'invalid_task_after_finished_at',
  'invalid_task_after_started_at',
  'invalid_task_before_enqueued_at',
  'invalid_task_before_finished_at',
  'invalid_task_before_started_at',
  'invalid_task_canceled_by',
  'invalid_task_from',
  'invalid_task_limit',
  'invalid_task_reverse',
  'invalid_task_statuses',
  'invalid_task_types',
  'invalid_task_uids',
  'invalid_batch_uids',
  'io_error',
  'feature_not_enabled',
  'malformed_payload',
  'max_fields_limit_exceeded',
  'missing_api_key_actions',
  'missing_api_key_expires_at',
  'missing_api_key_indexes',
  'missing_authorization_header',
  'missing_content_type',
  'missing_document_id',
  'missing_facet_search_facet_name',
  'missing_index_uid',
  'missing_master_key',
  'missing_network_url',
  'missing_payload',
  'missing_search_hybrid',
  'missing_swap_indexes',
  'missing_task_filters',
  'no_space_left_on_device',
  'payload_too_large',
  'remote_bad_response',
  'remote_bad_request',
  'remote_could_not_send_request',
  'remote_invalid_api_key',
  'remote_remote_error',
  'remote_timeout',
  'too_many_search_requests',
  'task_not_found',
  'task_file_not_found',
  'batch_not_found',
  'too_many_open_files',
  'too_many_vectors',
  'unretrievable_document',
  'unretrievable_error_code',
  'unsupported_media_type',
  'vector_embedding_error',
  'not_found_similar_id',
  'invalid_document_edition_context',
  'invalid_document_edition_function_filter',
  'edit_documents_by_function_error',
  'invalid_settings_index_chat',
  'unimplemented_external_function_calling',
  'unimplemented_non_streaming_chat_completions',
  'unimplemented_multi_choice_chat_completions',
  'chat_not_found',
  'invalid_chat_setting_document_template',
  'invalid_chat_completion_org_id',
  'invalid_chat_completion_project_id',
  'invalid_chat_completion_api_version',
  'invalid_chat_completion_deployment_id',
  'invalid_chat_completion_source',
  'invalid_chat_completion_base_api',
  'invalid_chat_completion_api_key',
  'invalid_chat_completion_prompts',
  'invalid_chat_completion_system_prompt',
  'invalid_chat_completion_search_description_prompt',
  'invalid_chat_completion_search_query_param_prompt',
  'invalid_chat_completion_search_index_uid_param_prompt',
  'invalid_chat_completion_pre_query_prompt',
])

export type CodeSchema = v.InferOutput<typeof CodeSchema>

export const ErrorTypeSchema = v.picklist(['internal', 'invalid_request', 'auth', 'system'])

export type ErrorTypeSchema = v.InferOutput<typeof ErrorTypeSchema>

export const ResponseErrorSchema = v.object({
  message: v.pipe(v.string(), v.description('The error message.')),
  code: v.pipe(CodeSchema, v.description('The error code.')),
  type: v.pipe(ErrorTypeSchema, v.description('The error type.')),
  link: v.pipe(v.string(), v.description('A link to the documentation about this specific error.')),
})

export type ResponseErrorSchema = v.InferOutput<typeof ResponseErrorSchema>

export const TaskViewSchema = v.object({
  uid: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('The unique sequential identifier of the task.'),
    v.metadata({ examples: [4312] }),
  ),
  batchUid: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('The unique identifier of the index where this task is operated.'),
      v.metadata({ examples: ['movies'] }),
    ),
  ),
  indexUid: v.optional(v.nullable(v.string())),
  status: StatusSchema,
  type: v.pipe(KindSchema, v.description('The type of the task.')),
  canceledBy: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'The uid of the task that performed the taskCancelation if the task has been canceled.',
      ),
      v.metadata({ examples: [4326] }),
    ),
  ),
  details: v.optional(v.union([v.null(), DetailsViewSchema])),
  error: v.optional(v.union([v.null(), ResponseErrorSchema])),
  duration: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Total elasped time the engine was in processing state expressed as a `ISO-8601` duration format.',
      ),
      v.metadata({ examples: [null] }),
    ),
  ),
  enqueuedAt: v.pipe(
    v.string(),
    v.description('An `RFC 3339` format for date/time/duration.'),
    v.metadata({ examples: ['2024-08-08_14:12:09.393Z'] }),
  ),
  startedAt: v.optional(
    v.pipe(
      v.string(),
      v.description('An `RFC 3339` format for date/time/duration.'),
      v.metadata({ examples: ['2024-08-08_14:12:09.393Z'] }),
    ),
  ),
  finishedAt: v.optional(
    v.pipe(
      v.string(),
      v.description('An `RFC 3339` format for date/time/duration.'),
      v.metadata({ examples: ['2024-08-08_14:12:09.393Z'] }),
    ),
  ),
})

export type TaskViewSchema = v.InferOutput<typeof TaskViewSchema>

export const AllTasksSchema = v.object({
  results: v.pipe(
    v.array(TaskViewSchema),
    v.description('The list of tasks that matched the filter.'),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description(
      'Total number of browsable results using offset/limit parameters for the given resource.',
    ),
  ),
  limit: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description(
      'Limit given for the query. If limit is not provided as a query parameter, this parameter displays the default limit value.',
    ),
  ),
  from: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description('The first task uid returned.'),
    ),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'Represents the value to send in from to fetch the next slice of the results. The first item for the next slice starts at this exact number. When the returned value is null, it means that all the data have been browsed in the given order.',
      ),
    ),
  ),
})

export type AllTasksSchema = v.InferOutput<typeof AllTasksSchema>

export const BTreeMapSchema = v.record(
  v.string(),
  v.array(
    v.object({
      start: v.pipe(v.number(), v.integer(), v.minValue(0)),
      length: v.pipe(v.number(), v.integer(), v.minValue(0)),
      indices: v.optional(v.nullable(v.array(v.pipe(v.number(), v.integer(), v.minValue(0))))),
    }),
  ),
)

export type BTreeMapSchema = v.InferOutput<typeof BTreeMapSchema>

export const BrowseQuerySchema = v.object({
  offset: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [150] })),
  limit: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 20),
    v.metadata({ examples: [1] }),
  ),
  fields: v.optional(
    v.pipe(v.nullable(v.array(v.string())), v.metadata({ examples: [['title, description']] })),
  ),
  retrieveVectors: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  ids: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.metadata({ examples: [['cody', 'finn', 'brandy', 'gambit']] }),
    ),
  ),
  filter: v.optional(v.any()),
})

export type BrowseQuerySchema = v.InferOutput<typeof BrowseQuerySchema>

export const FacetStatsSchema = v.object({ min: v.number(), max: v.number() })

export type FacetStatsSchema = v.InferOutput<typeof FacetStatsSchema>

export const ComputedFacetsSchema = v.object({
  distribution: v.record(
    v.string(),
    v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))),
  ),
  stats: v.record(v.string(), FacetStatsSchema),
})

export type ComputedFacetsSchema = v.InferOutput<typeof ComputedFacetsSchema>

export const CreateApiKeySchema = v.object({
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('A description for the key. `null` if empty.'),
      v.metadata({ examples: [null] }),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('A human-readable name for the key. `null` if empty.'),
      v.metadata({ examples: ['Indexing Products API key'] }),
    ),
  ),
  uid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "A uuid v4 to identify the API Key. If not specified, it's generated by Meilisearch.",
    ),
    v.metadata({ examples: [null] }),
  ),
  actions: v.pipe(
    v.array(ActionSchema),
    v.description(
      'A list of actions permitted for the key. `["*"]` for all actions. The `*` character can be used as a wildcard when located at the last position. e.g. `documents.*` to authorize access on all documents endpoints.',
    ),
    v.metadata({ examples: [['documents.add']] }),
  ),
  indexes: v.pipe(
    v.array(v.string()),
    v.description(
      'A list of accessible indexes permitted for the key. `["*"]` for all indexes. The `*` character can be used as a wildcard when located at the last position. e.g. `products_*` to allow access to all indexes whose names start with `products_`.',
    ),
    v.metadata({ examples: [['products']] }),
  ),
  expiresAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Represent the expiration date and time as RFC 3339 format. `null` equals to no expiration time.',
      ),
    ),
  ),
})

export type CreateApiKeySchema = v.InferOutput<typeof CreateApiKeySchema>

export const DocumentDeletionByFilterSchema = v.object({ filter: v.any() })

export type DocumentDeletionByFilterSchema = v.InferOutput<typeof DocumentDeletionByFilterSchema>

export const DocumentEditionByFunctionSchema = v.object({
  filter: v.optional(v.pipe(v.any(), v.description('A string containing a RHAI function.'))),
  context: v.optional(v.pipe(v.any(), v.description('A string containing a filter expression.'))),
  function: v.pipe(
    v.string(),
    v.description(
      'An object with data Meilisearch should make available for the editing function.',
    ),
  ),
})

export type DocumentEditionByFunctionSchema = v.InferOutput<typeof DocumentEditionByFunctionSchema>

export const FacetSearchQuerySchema = v.object({
  facet_query: v.optional(v.nullable(v.string())),
  facet_name: v.string(),
  q: v.optional(v.nullable(v.string())),
  vector: v.optional(
    v.nullable(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
})

export type FacetSearchQuerySchema = v.InferOutput<typeof FacetSearchQuerySchema>

export const FederatedFacetsSchema = v.record(v.string(), ComputedFacetsSchema)

export type FederatedFacetsSchema = v.InferOutput<typeof FederatedFacetsSchema>

export const IndexUidSchema = v.pipe(
  v.string(),
  v.description(
    'An index uid is composed of only ascii alphanumeric characters, - and _, between 1 and 400\nbytes long',
  ),
  v.metadata({ examples: ['movies'] }),
)

export type IndexUidSchema = v.InferOutput<typeof IndexUidSchema>

export const FederationOptionsSchema = v.object({
  weight: v.number(),
  remote: v.optional(v.nullable(v.string())),
  queryPosition: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
})

export type FederationOptionsSchema = v.InferOutput<typeof FederationOptionsSchema>

export const SearchQueryWithIndexSchema = v.pipe(
  v.object({
    indexUid: IndexUidSchema,
    q: v.optional(v.nullable(v.string())),
    vector: v.optional(
      v.nullable(
        v.array(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
      ),
    ),
    hybrid: v.optional(v.union([v.null(), HybridQuerySchema])),
    offset: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    limit: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    page: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    hitsPerPage: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    attributesToRetrieve: v.optional(
      v.nullable(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    ),
    retrieveVectors: v.boolean(),
    attributesToCrop: v.optional(v.nullable(v.array(v.string()))),
    cropLength: v.pipe(v.number(), v.integer(), v.minValue(0)),
    attributesToHighlight: v.optional(
      v.nullable(
        v.pipe(
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    ),
    showRankingScore: v.boolean(),
    showRankingScoreDetails: v.boolean(),
    showMatchesPosition: v.boolean(),
    filter: v.optional(v.any()),
    sort: v.optional(v.nullable(v.array(v.string()))),
    distinct: v.optional(v.nullable(v.string())),
    facets: v.optional(v.nullable(v.array(v.string()))),
    highlightPreTag: v.string(),
    highlightPostTag: v.string(),
    cropMarker: v.string(),
    matchingStrategy: MatchingStrategySchema,
    attributesToSearchOn: v.optional(v.nullable(v.array(v.string()))),
    rankingScoreThreshold: v.optional(v.union([v.null(), RankingScoreThresholdSchema])),
    locales: v.optional(v.nullable(v.array(LocaleSchema))),
    federationOptions: v.optional(v.union([v.null(), FederationOptionsSchema])),
  }),
  v.description('A `SearchQuery` + an index UID and optional FederationOptions.'),
)

export type SearchQueryWithIndexSchema = v.InferOutput<typeof SearchQueryWithIndexSchema>

export const MergeFacetsSchema = v.partial(
  v.object({ maxValuesPerFacet: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))) }),
)

export type MergeFacetsSchema = v.InferOutput<typeof MergeFacetsSchema>

export const FederationSchema = v.object({
  limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
  offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
  facetsByIndex: v.record(v.string(), v.nullable(v.array(v.string()))),
  mergeFacets: v.optional(v.union([v.null(), MergeFacetsSchema])),
})

export type FederationSchema = v.InferOutput<typeof FederationSchema>

export const FederatedSearchSchema = v.object({
  queries: v.array(SearchQueryWithIndexSchema),
  federation: v.optional(v.union([v.null(), FederationSchema])),
})

export type FederatedSearchSchema = v.InferOutput<typeof FederatedSearchSchema>

export const HitsInfoSchema = v.union([
  v.object({
    hitsPerPage: v.pipe(v.number(), v.integer(), v.minValue(0)),
    page: v.pipe(v.number(), v.integer(), v.minValue(0)),
    totalPages: v.pipe(v.number(), v.integer(), v.minValue(0)),
    totalHits: v.pipe(v.number(), v.integer(), v.minValue(0)),
  }),
  v.object({
    limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
    offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
    estimatedTotalHits: v.pipe(v.number(), v.integer(), v.minValue(0)),
  }),
])

export type HitsInfoSchema = v.InferOutput<typeof HitsInfoSchema>

export const SearchHitSchema = v.pipe(
  v.partial(
    v.looseObject({
      _formatted: v.any(),
      _matchesPosition: v.union([v.null(), BTreeMapSchema]),
      _rankingScore: v.nullable(v.number()),
      _rankingScoreDetails: v.nullable(v.record(v.string(), v.any())),
    }),
  ),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['_formatted', '_matchesPosition', '_rankingScore', '_rankingScoreDetails'].includes(key) ||
        v.safeParse(v.any(), value).success,
    ),
  ),
)

export type SearchHitSchema = v.InferOutput<typeof SearchHitSchema>

export const FederatedSearchResultSchema = v.intersect([
  HitsInfoSchema,
  v.object({
    hits: v.array(SearchHitSchema),
    processingTimeMs: v.pipe(v.number(), v.integer(), v.minValue(0)),
    semanticHitCount: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
    facetDistribution: v.optional(
      v.nullable(
        v.record(v.string(), v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0)))),
      ),
    ),
    facetStats: v.optional(v.nullable(v.record(v.string(), FacetStatsSchema))),
    facetsByIndex: v.optional(FederatedFacetsSchema),
    remoteErrors: v.optional(v.nullable(v.record(v.string(), ResponseErrorSchema))),
  }),
])

export type FederatedSearchResultSchema = v.InferOutput<typeof FederatedSearchResultSchema>

export const LogModeSchema = v.picklist(['human', 'json', 'profile'])

export type LogModeSchema = v.InferOutput<typeof LogModeSchema>

export const GetLogsSchema = v.object({
  target: v.pipe(
    v.optional(v.string(), 'info'),
    v.description(
      'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
    ),
    v.metadata({ examples: ['milli=trace,index_scheduler,actix_web=off'] }),
  ),
  mode: v.optional(
    v.union([v.pipe(LogModeSchema, v.description('Lets you customize the format of the logs.'))]),
    'Human',
  ),
  profileMemory: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'A boolean to indicate if you want to profile the memory as well. This is only useful while using the `profile` mode.\nBe cautious, though; it slows down the engine a lot.',
    ),
  ),
})

export type GetLogsSchema = v.InferOutput<typeof GetLogsSchema>

export const HealthStatusSchema = v.literal('available')

export type HealthStatusSchema = v.InferOutput<typeof HealthStatusSchema>

export const HealthResponseSchema = v.object({
  status: v.pipe(HealthStatusSchema, v.description('The status of the instance.')),
})

export type HealthResponseSchema = v.InferOutput<typeof HealthResponseSchema>

export const IndexCreateRequestSchema = v.object({
  uid: v.pipe(IndexUidSchema, v.description('The name of the index')),
  primaryKey: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The primary key of the index'),
      v.metadata({ examples: ['id'] }),
    ),
  ),
})

export type IndexCreateRequestSchema = v.InferOutput<typeof IndexCreateRequestSchema>

export const IndexStatsSchema = v.pipe(
  v.object({
    numberOfDocuments: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of documents in the index'),
    ),
    rawDocumentDbSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Size of the documents database, in bytes.'),
    ),
    avgDocumentSize: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Average size of a document in the documents database.'),
    ),
    isIndexing: v.pipe(
      v.boolean(),
      v.description('Whether or not the index is currently ingesting document'),
    ),
    numberOfEmbeddings: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Number of embeddings in the index'),
      ),
    ),
    numberOfEmbeddedDocuments: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Number of embedded documents in the index'),
      ),
    ),
    fieldDistribution: v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))),
      v.description(
        'Association of every field name with the number of times it occurs in the documents.',
      ),
    ),
  }),
  v.description('Stats of an `Index`, as known to the `stats` route.'),
)

export type IndexStatsSchema = v.InferOutput<typeof IndexStatsSchema>

export const IndexViewSchema = v.object({
  uid: v.pipe(v.string(), v.description('Unique identifier for the index')),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('An `RFC 3339` format for date/time/duration.'),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('An `RFC 3339` format for date/time/duration.'),
  ),
  primaryKey: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Custom primaryKey for documents')),
  ),
})

export type IndexViewSchema = v.InferOutput<typeof IndexViewSchema>

export const KeyViewSchema = v.object({
  name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the API Key if any'))),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The description of the API Key if any')),
  ),
  key: v.pipe(v.string(), v.description('The actual API Key you can send to Meilisearch')),
  uid: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The `Uuid` specified while creating the key or autogenerated by Meilisearch.'),
  ),
  actions: v.pipe(v.array(ActionSchema), v.description('The actions accessible with this key.')),
  indexes: v.pipe(v.array(v.string()), v.description('The indexes accessible with this key.')),
  expiresAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
      ),
    ),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date of creation of this API Key.'),
    v.metadata({ readOnly: true }),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date of the last update made on this key.'),
    v.metadata({ readOnly: true }),
  ),
})

export type KeyViewSchema = v.InferOutput<typeof KeyViewSchema>

export const RemoteSchema = v.partial(
  v.object({
    url: v.pipe(
      v.nullable(v.string()),
      v.metadata({
        examples: [
          {
            'ms-0': { url: 'http://localhost:7700', searchApiKey: null },
            'ms-1': { url: 'http://localhost:7701', searchApiKey: 'foo' },
            'ms-2': { url: 'http://localhost:7702', searchApiKey: 'bar' },
          },
        ],
      }),
    ),
    searchApiKey: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['XWnBI8QHUc-4IlqbKPLUDuhftNq19mQtjc6JvmivzJU'] }),
    ),
  }),
)

export type RemoteSchema = v.InferOutput<typeof RemoteSchema>

export const NetworkSchema = v.partial(
  v.object({
    remotes: v.pipe(
      v.nullable(v.record(v.string(), RemoteSchema)),
      v.metadata({ examples: ['http://localhost:7700'] }),
    ),
    self: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['ms-00'] })),
  }),
)

export type NetworkSchema = v.InferOutput<typeof NetworkSchema>

export const PaginationViewIndexViewSchema = v.object({
  results: v.array(
    v.object({
      uid: v.pipe(v.string(), v.description('Unique identifier for the index')),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('An `RFC 3339` format for date/time/duration.'),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('An `RFC 3339` format for date/time/duration.'),
      ),
      primaryKey: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Custom primaryKey for documents')),
      ),
    }),
  ),
  offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
  total: v.pipe(v.number(), v.integer(), v.minValue(0)),
})

export type PaginationViewIndexViewSchema = v.InferOutput<typeof PaginationViewIndexViewSchema>

export const PaginationViewKeyViewSchema = v.object({
  results: v.array(
    v.object({
      name: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The name of the API Key if any')),
      ),
      description: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The description of the API Key if any')),
      ),
      key: v.pipe(v.string(), v.description('The actual API Key you can send to Meilisearch')),
      uid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The `Uuid` specified while creating the key or autogenerated by Meilisearch.',
        ),
      ),
      actions: v.pipe(
        v.array(ActionSchema),
        v.description('The actions accessible with this key.'),
      ),
      indexes: v.pipe(v.array(v.string()), v.description('The indexes accessible with this key.')),
      expiresAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The expiration date of the key. Once this timestamp is exceeded the key is not deleted but cannot be used anymore.',
          ),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date of creation of this API Key.'),
        v.metadata({ readOnly: true }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date of the last update made on this key.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
  total: v.pipe(v.number(), v.integer(), v.minValue(0)),
})

export type PaginationViewKeyViewSchema = v.InferOutput<typeof PaginationViewKeyViewSchema>

export const PaginationViewValueSchema = v.object({
  results: v.array(v.any()),
  offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
  limit: v.pipe(v.number(), v.integer(), v.minValue(0)),
  total: v.pipe(v.number(), v.integer(), v.minValue(0)),
})

export type PaginationViewValueSchema = v.InferOutput<typeof PaginationViewValueSchema>

export const PatchApiKeySchema = v.partial(
  v.object({
    description: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['This key is used to update documents in the products index'] }),
    ),
    name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Indexing Products API key'] })),
  }),
)

export type PatchApiKeySchema = v.InferOutput<typeof PatchApiKeySchema>

export const ProximityPrecisionViewSchema = v.picklist(['byWord', 'byAttribute'])

export type ProximityPrecisionViewSchema = v.InferOutput<typeof ProximityPrecisionViewSchema>

export const RankingRuleViewSchema = v.union([
  v.pipe(
    v.literal('Words'),
    v.description(
      'Sorted by decreasing number of matched query terms.\nQuery words at the front of an attribute is considered better than if it was at the back.',
    ),
  ),
  v.pipe(v.literal('Typo'), v.description('Sorted by increasing number of typos.')),
  v.pipe(
    v.literal('Proximity'),
    v.description('Sorted by increasing distance between matched query terms.'),
  ),
  v.pipe(
    v.literal('Attribute'),
    v.description(
      'Documents with quey words contained in more important\nattributes are considered better.',
    ),
  ),
  v.pipe(
    v.literal('Sort'),
    v.description(
      'Dynamically sort at query time the documents. None, one or multiple Asc/Desc sortable\nattributes can be used in place of this criterion at query time.',
    ),
  ),
  v.pipe(
    v.literal('Exactness'),
    v.description('Sorted by the similarity of the matched words with the query words.'),
  ),
  v.pipe(
    v.object({
      Asc: v.pipe(
        v.string(),
        v.description('Sorted by the increasing value of the field specified.'),
      ),
    }),
    v.description('Sorted by the increasing value of the field specified.'),
  ),
  v.pipe(
    v.object({
      Desc: v.pipe(
        v.string(),
        v.description('Sorted by the decreasing value of the field specified.'),
      ),
    }),
    v.description('Sorted by the decreasing value of the field specified.'),
  ),
])

export type RankingRuleViewSchema = v.InferOutput<typeof RankingRuleViewSchema>

export const RuntimeTogglableFeaturesSchema = v.partial(
  v.object({
    metrics: v.nullable(v.boolean()),
    logsRoute: v.nullable(v.boolean()),
    editDocumentsByFunction: v.nullable(v.boolean()),
    containsFilter: v.nullable(v.boolean()),
    network: v.nullable(v.boolean()),
    getTaskDocumentsRoute: v.nullable(v.boolean()),
    compositeEmbedders: v.nullable(v.boolean()),
    chatCompletions: v.nullable(v.boolean()),
  }),
)

export type RuntimeTogglableFeaturesSchema = v.InferOutput<typeof RuntimeTogglableFeaturesSchema>

export const SearchQuerySchema = v.object({
  q: v.optional(v.nullable(v.string())),
  vector: v.optional(
    v.nullable(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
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
})

export type SearchQuerySchema = v.InferOutput<typeof SearchQuerySchema>

export const SearchResultSchema = v.intersect([
  HitsInfoSchema,
  v.object({
    hits: v.array(SearchHitSchema),
    query: v.string(),
    processingTimeMs: v.pipe(v.number(), v.integer(), v.minValue(0)),
    facetDistribution: v.optional(v.nullable(v.record(v.string(), v.any()))),
    facetStats: v.optional(v.nullable(v.record(v.string(), FacetStatsSchema))),
    semanticHitCount: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
  }),
])

export type SearchResultSchema = v.InferOutput<typeof SearchResultSchema>

export const SearchResultWithIndexSchema = v.intersect([
  SearchResultSchema,
  v.object({ indexUid: v.string() }),
])

export type SearchResultWithIndexSchema = v.InferOutput<typeof SearchResultWithIndexSchema>

export const SearchResultsSchema = v.object({ results: v.array(SearchResultWithIndexSchema) })

export type SearchResultsSchema = v.InferOutput<typeof SearchResultsSchema>

export const SettingsCheckedSchema = v.pipe(
  v.partial(
    v.strictObject({
      displayedAttributes: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Fields displayed in the returned documents.'),
        v.metadata({ examples: [['id', 'title', 'description', 'url']] }),
      ),
      searchableAttributes: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'Fields in which to search for matching query words sorted by order of importance.',
        ),
        v.metadata({ examples: [['title', 'description']] }),
      ),
      filterableAttributes: v.pipe(
        v.nullable(v.array(FilterableAttributesRuleSchema)),
        v.description(
          'Attributes to use for faceting and filtering. See [Filtering and Faceted Search](https://www.meilisearch.com/docs/learn/filtering_and_sorting/search_with_facet_filters).',
        ),
        v.metadata({ examples: [['release_date', 'genre']] }),
      ),
      sortableAttributes: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Attributes to use when sorting search results.'),
        v.metadata({ examples: [['release_date']] }),
      ),
      rankingRules: v.pipe(
        v.nullable(v.array(v.string())),
        v.description(
          'List of ranking rules sorted by order of importance. The order is customizable.\n[A list of ordered built-in ranking rules](https://www.meilisearch.com/docs/learn/relevancy/relevancy).',
        ),
        v.metadata({ examples: [['words', 'typo', 'proximity', 'attribute', 'exactness']] }),
      ),
      stopWords: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of words ignored when present in search queries.'),
        v.metadata({ examples: [['the', 'a', 'them', 'their']] }),
      ),
      nonSeparatorTokens: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of characters not delimiting where one term begins and ends.'),
        v.metadata({ examples: [[' ', '\n']] }),
      ),
      separatorTokens: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of characters delimiting where one term begins and ends.'),
        v.metadata({ examples: [['S']] }),
      ),
      dictionary: v.pipe(
        v.nullable(v.array(v.string())),
        v.description('List of strings Meilisearch should parse as a single term.'),
        v.metadata({ examples: [['iPhone pro']] }),
      ),
      synonyms: v.pipe(
        v.nullable(v.record(v.string(), v.array(v.string()))),
        v.description(
          'List of associated words treated similarly. A word associated to an array of word as synonyms.',
        ),
        v.metadata({ examples: [{ he: ['she', 'they', 'them'], phone: ['iPhone', 'android'] }] }),
      ),
      distinctAttribute: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Search returns documents with distinct (different) values of the given field.',
        ),
        v.metadata({ examples: ['sku'] }),
      ),
      proximityPrecision: v.pipe(
        v.nullable(v.string()),
        v.description('Precision level when calculating the proximity ranking rule.'),
        v.metadata({ examples: ['byAttribute'] }),
      ),
      typoTolerance: v.union([
        v.null(),
        v.pipe(TypoSettingsSchema, v.description('Customize typo tolerance feature.')),
      ]),
      faceting: v.union([
        v.null(),
        v.pipe(FacetingSettingsSchema, v.description('Faceting settings.')),
      ]),
      pagination: v.union([
        v.null(),
        v.pipe(PaginationSettingsSchema, v.description('Pagination settings.')),
      ]),
      embedders: v.pipe(
        v.nullable(v.record(v.string(), SettingEmbeddingSettingsSchema)),
        v.description('Embedder required for performing semantic search queries.'),
      ),
      searchCutoffMs: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description('Maximum duration of a search query.'),
        v.metadata({ examples: [50] }),
      ),
      localizedAttributes: v.pipe(
        v.nullable(v.array(LocalizedAttributesRuleViewSchema)),
        v.metadata({ examples: [50] }),
      ),
      facetSearch: v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
      prefixSearch: v.union([v.null(), PrefixSearchSettingsSchema]),
      chat: v.union([
        v.null(),
        v.pipe(ChatSettingsSchema, v.description('Customize the chat prompting.')),
      ]),
    }),
  ),
  v.description(
    'Holds all the settings for an index. `T` can either be `Checked` if they represents settings\nwhose validity is guaranteed, or `Unchecked` if they need to be validated. In the later case, a\ncall to `check` will return a `Settings<Checked>` from a `Settings<Unchecked>`.',
  ),
)

export type SettingsCheckedSchema = v.InferOutput<typeof SettingsCheckedSchema>

export const SimilarQuerySchema = v.object({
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
})

export type SimilarQuerySchema = v.InferOutput<typeof SimilarQuerySchema>

export const SimilarResultSchema = v.intersect([
  HitsInfoSchema,
  v.object({
    hits: v.array(SearchHitSchema),
    id: v.string(),
    processingTimeMs: v.pipe(v.number(), v.integer(), v.minValue(0)),
  }),
])

export type SimilarResultSchema = v.InferOutput<typeof SimilarResultSchema>

export const StatsSchema = v.object({
  databaseSize: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('The disk space used by the database, in bytes.'),
  ),
  usedDatabaseSize: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('The size of the database, in bytes.'),
  ),
  lastUpdate: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The date of the last update in the RFC 3339 formats. Can be `null` if no update has ever been processed.',
      ),
    ),
  ),
  indexes: v.pipe(
    v.record(v.string(), IndexStatsSchema),
    v.description('The stats of every individual index your API key lets you access.'),
  ),
})

export type StatsSchema = v.InferOutput<typeof StatsSchema>

export const SummarizedTaskViewSchema = v.object({
  taskUid: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('The task unique identifier.'),
  ),
  indexUid: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The index affected by this task. May be `null` if the task is not linked to any index.',
      ),
    ),
  ),
  status: v.pipe(StatusSchema, v.description('The status of the task.')),
  type: v.pipe(KindSchema, v.description('The type of the task.')),
  enqueuedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date on which the task was enqueued.'),
  ),
})

export type SummarizedTaskViewSchema = v.InferOutput<typeof SummarizedTaskViewSchema>

export const SwapIndexesPayloadSchema = v.object({
  indexes: v.pipe(
    v.array(IndexUidSchema),
    v.description('Array of the two indexUids to be swapped'),
  ),
})

export type SwapIndexesPayloadSchema = v.InferOutput<typeof SwapIndexesPayloadSchema>

export const UncheckedSchema = v.any()

export type UncheckedSchema = v.InferOutput<typeof UncheckedSchema>

export const UpdateIndexRequestSchema = v.partial(
  v.object({
    primaryKey: v.pipe(v.nullable(v.string()), v.description('The new primary key of the index')),
  }),
)

export type UpdateIndexRequestSchema = v.InferOutput<typeof UpdateIndexRequestSchema>

export const UpdateStderrLogsSchema = v.object({
  target: v.pipe(
    v.optional(v.string(), 'info'),
    v.description(
      'Lets you specify which parts of the code you want to inspect and is formatted like that: code_part=log_level,code_part=log_level\n- If the `code_part` is missing, then the `log_level` will be applied to everything.\n- If the `log_level` is missing, then the `code_part` will be selected in `info` log level.',
    ),
    v.metadata({ examples: ['milli=trace,index_scheduler,actix_web=off'] }),
  ),
})

export type UpdateStderrLogsSchema = v.InferOutput<typeof UpdateStderrLogsSchema>

export const VersionResponseSchema = v.object({
  commitSha: v.pipe(
    v.string(),
    v.description('The commit used to compile this build of Meilisearch.'),
  ),
  commitDate: v.pipe(v.string(), v.description('The date of this build.')),
  pkgVersion: v.pipe(v.string(), v.description('The version of Meilisearch.')),
})

export type VersionResponseSchema = v.InferOutput<typeof VersionResponseSchema>
