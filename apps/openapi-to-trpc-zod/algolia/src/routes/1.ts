import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AclSchema,
  ActionSchema,
  AddApiKeyResponseSchema,
  AnchoringSchema,
  ApiKeySchema,
  AroundLatLngSchema,
  AroundRadiusSchema,
  BatchResponseSchema,
  BrowseParamsSchema,
  BrowseResponseSchema,
  ClusterNameSchema,
  ConditionSchema,
  ConsequenceSchema,
  CreatedAtSchema,
  DataSizeSchema,
  DeletedAtSchema,
  DictionaryActionSchema,
  DictionaryEntrySchema,
  DictionaryTypeSchema,
  FacetFiltersSchema,
  FacetQuerySchema,
  FiltersSchema,
  GetApiKeyResponseSchema,
  GetTaskResponseSchema,
  HighlightResultSchema,
  HitsPerPageSchema,
  IdSchema,
  IndexNameSchema,
  IndexSettingsSchema,
  InsideBoundingBoxSchema,
  InsidePolygonSchema,
  KeyStringSchema,
  LanguagesSchema,
  ListIndicesResponseSchema,
  LogTypeSchema,
  MaxFacetHitsSchema,
  NbHitsSchema,
  NbRecordsSchema,
  NumericFiltersSchema,
  ObjectIDSchema,
  ObjectIDsSchema,
  OperationTypeSchema,
  PageSchema,
  ParametersHitsPerPageSchema,
  ParametersPageSchema,
  ParametersQuerySchema,
  ParamsAsStringSchema,
  QuerySchema,
  RuleIDSchema,
  RuleSchema,
  ScopeTypeSchema,
  SearchDictionaryEntriesResponseSchema,
  SearchForFacetValuesResponseSchema,
  SearchParamsSchema,
  SearchQuerySchema,
  SearchResponseSchema,
  SearchResultSchema,
  SearchStrategySchema,
  SearchSynonymsResponseSchema,
  SettingsResponseSchema,
  SourceSchema,
  SourcesSchema,
  StandardEntriesSchema,
  SupportedLanguageSchema,
  SynonymHitSchema,
  SynonymHitsSchema,
  SynonymTypeSchema,
  TagFiltersSchema,
  TaskIDSchema,
  TimeRangeSchema,
  UpdatedAtResponseSchema,
  UpdatedAtSchema,
  UserIDSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const _1Router = t.router({
  post1IndexesIndexNameQuery: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        body: SearchParamsSchema,
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesQueries: t.procedure
    .input(
      z.strictObject({
        requests: z.array(SearchQuerySchema),
        strategy: SearchStrategySchema.exactOptional(),
      }),
    )
    .output(z.strictObject({ results: z.array(SearchResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameFacetsFacetNameQuery: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        facetName: z.string(),
        params: ParamsAsStringSchema.exactOptional(),
        facetQuery: FacetQuerySchema.exactOptional(),
        maxFacetHits: MaxFacetHitsSchema.exactOptional(),
      }),
    )
    .output(SearchForFacetValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameBrowse: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        body: BrowseParamsSchema,
      }),
    )
    .output(BrowseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexName: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        body: z
          .object({})
          .meta({
            examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }],
          }),
      }),
    )
    .output(
      z.strictObject({
        createdAt: CreatedAtSchema,
        taskID: TaskIDSchema,
        objectID: ObjectIDSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexName: t.procedure
    .input(z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }))
    .output(
      z
        .strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema })
        .meta({ description: 'Response, taskID, and deletion timestamp.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameObjectID: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
        attributesToRetrieve: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({}).meta({ description: 'The requested record.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameObjectID: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
        body: z
          .object({})
          .meta({
            examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }],
          }),
      }),
    )
    .output(
      z
        .strictObject({
          taskID: TaskIDSchema.exactOptional(),
          updatedAt: UpdatedAtSchema.exactOptional(),
          objectID: ObjectIDSchema.exactOptional(),
        })
        .meta({
          description: 'Response, taskID, unique object identifier, and an update timestamp.',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameObjectID: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
      }),
    )
    .output(
      z
        .strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema })
        .meta({ description: 'Response, taskID, and deletion timestamp.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameDeleteByQuery: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        facetFilters: FacetFiltersSchema.exactOptional(),
        filters: FiltersSchema.exactOptional(),
        numericFilters: NumericFiltersSchema.exactOptional(),
        tagFilters: TagFiltersSchema.exactOptional(),
        aroundLatLng: AroundLatLngSchema.exactOptional(),
        aroundRadius: AroundRadiusSchema.exactOptional(),
        insideBoundingBox: InsideBoundingBoxSchema.exactOptional(),
        insidePolygon: InsidePolygonSchema.exactOptional(),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameClear: t.procedure
    .input(z.object({ indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }) }))
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameObjectIDPartial: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: ObjectIDSchema,
        createIfNotExists: z.boolean().default(true).exactOptional(),
        body: z.object({}).meta({ description: 'Attributes to update.' }),
      }),
    )
    .output(
      z
        .strictObject({
          taskID: TaskIDSchema.exactOptional(),
          updatedAt: UpdatedAtSchema.exactOptional(),
          objectID: ObjectIDSchema.exactOptional(),
        })
        .meta({
          description: 'Response, taskID, unique object identifier, and an update timestamp.',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameBatch: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        requests: z.array(
          z.strictObject({
            action: ActionSchema,
            body: z
              .object({})
              .meta({
                description: 'Operation arguments (varies with specified `action`).',
                examples: [
                  {
                    name: 'Betty Jane McCamey',
                    company: 'Vita Foods Inc.',
                    email: 'betty@mccamey.com',
                  },
                ],
              }),
          }),
        ),
      }),
    )
    .output(BatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesBatch: t.procedure
    .input(
      z
        .strictObject({
          requests: z.array(
            z.strictObject({
              action: ActionSchema,
              body: z
                .object({})
                .meta({ description: 'Operation arguments (varies with specified `action`).' })
                .exactOptional(),
              indexName: IndexNameSchema,
            }),
          ),
        })
        .meta({ description: 'Batch parameters.' }),
    )
    .output(
      z.strictObject({
        taskID: z
          .record(z.string(), TaskIDSchema)
          .meta({ description: 'Task IDs. One for each index.' }),
        objectIDs: ObjectIDsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesObjects: t.procedure
    .input(
      z
        .strictObject({
          requests: z.array(
            z
              .strictObject({
                attributesToRetrieve: z
                  .array(z.string())
                  .meta({
                    description:
                      'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
                    examples: [['author', 'title', 'content']],
                  })
                  .exactOptional(),
                objectID: z
                  .string()
                  .meta({
                    description: 'Object ID for the record to retrieve.',
                    examples: ['product-1'],
                  }),
                indexName: z
                  .string()
                  .meta({
                    description: 'Index from which to retrieve the records.',
                    examples: ['books'],
                  }),
              })
              .meta({ description: 'Request body for retrieving records.' }),
          ),
        })
        .meta({ description: 'Request parameters.' }),
    )
    .output(
      z.strictObject({
        message: z
          .string()
          .meta({
            description: 'An optional status message.',
            examples: ['Index INDEX_NAME does not exist.'],
          })
          .exactOptional(),
        results: z
          .array(
            z
              .object({})
              .nullable()
              .meta({
                description:
                  "Retrieved record.\n\n`null` if the requested `objectID` doesn't exist in the index.\n",
              }),
          )
          .meta({ description: 'Retrieved records.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameSettings: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        getVersion: z.int().default(1).exactOptional(),
      }),
    )
    .output(SettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameSettings: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        forwardToReplicas: z.boolean().exactOptional(),
        body: IndexSettingsSchema,
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: z.string().meta({ examples: ['synonymID'] }),
      }),
    )
    .output(SynonymHitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: z.string().meta({ examples: ['synonymID'] }),
        forwardToReplicas: z.boolean().exactOptional(),
        type: SynonymTypeSchema,
        synonyms: z
          .array(z.string())
          .meta({
            description: 'Words or phrases considered equivalent.',
            examples: [['vehicle', 'auto']],
          })
          .exactOptional(),
        input: z
          .string()
          .meta({
            description:
              'Word or phrase to appear in query strings (for [`onewaysynonym`s](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/one-way-synonyms)).',
            examples: ['car'],
          })
          .exactOptional(),
        word: z
          .string()
          .meta({
            description:
              'Word or phrase to appear in query strings (for [`altcorrection1` and `altcorrection2`](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-alternative-corrections)).',
            examples: ['car'],
          })
          .exactOptional(),
        corrections: z
          .array(z.string())
          .meta({ description: 'Words to be matched in records.', examples: [['vehicle', 'auto']] })
          .exactOptional(),
        placeholder: z
          .string()
          .meta({
            description:
              '[Placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders) to be put inside records.\n',
            examples: ['<Street>'],
          })
          .exactOptional(),
        replacements: z
          .array(z.string())
          .meta({
            description:
              'Query words that will match the [placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders).',
            examples: [['street', 'st']],
          })
          .exactOptional(),
      }),
    )
    .output(z.strictObject({ taskID: TaskIDSchema, updatedAt: UpdatedAtSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: z.string().meta({ examples: ['synonymID'] }),
        forwardToReplicas: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema })
        .meta({ description: 'Response, taskID, and deletion timestamp.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsBatch: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        forwardToReplicas: z.boolean().exactOptional(),
        replaceExistingSynonyms: z.boolean().exactOptional(),
        body: SynonymHitsSchema,
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsClear: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        forwardToReplicas: z.boolean().exactOptional(),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsSearch: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        query: QuerySchema.exactOptional(),
        type: SynonymTypeSchema.exactOptional(),
        page: PageSchema.exactOptional(),
        hitsPerPage: HitsPerPageSchema.exactOptional(),
      }),
    )
    .output(SearchSynonymsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Keys: t.procedure
    .output(
      z.strictObject({ keys: z.array(GetApiKeyResponseSchema).meta({ description: 'API keys.' }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1Keys: t.procedure
    .input(ApiKeySchema)
    .output(AddApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1KeysKey: t.procedure
    .input(z.object({ key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }) }))
    .output(GetApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1KeysKey: t.procedure
    .input(
      z.object({
        key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }),
        acl: z
          .array(AclSchema)
          .default([])
          .meta({
            description:
              "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
            examples: [['search', 'addObject']],
          }),
        description: z
          .string()
          .default('')
          .meta({
            description: 'Description of an API key to help you identify this API key.',
            examples: ['Used for indexing by the CLI'],
          })
          .exactOptional(),
        indexes: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
            examples: [['dev_*', 'prod_en_products']],
          })
          .exactOptional(),
        maxHitsPerQuery: z
          .int()
          .default(0)
          .meta({
            description:
              'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
          })
          .exactOptional(),
        maxQueriesPerIPPerHour: z
          .int()
          .default(0)
          .meta({
            description:
              "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
          })
          .exactOptional(),
        queryParameters: z
          .string()
          .default('')
          .meta({
            description:
              'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
            examples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'],
          })
          .exactOptional(),
        referers: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
            examples: [['*algolia.com*']],
          })
          .exactOptional(),
        validity: z
          .int()
          .default(0)
          .meta({
            description:
              "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
            examples: [86400],
          })
          .exactOptional(),
      }),
    )
    .output(z.strictObject({ key: KeyStringSchema, updatedAt: UpdatedAtSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1KeysKey: t.procedure
    .input(z.object({ key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }) }))
    .output(z.strictObject({ deletedAt: DeletedAtSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1KeysKeyRestore: t.procedure
    .input(z.object({ key: z.string().meta({ examples: ['ALGOLIA_API_KEY'] }) }))
    .output(AddApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameRulesObjectID: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: RuleIDSchema,
      }),
    )
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameRulesObjectID: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: RuleIDSchema,
        forwardToReplicas: z.boolean().exactOptional(),
        conditions: z
          .array(ConditionSchema)
          .min(0)
          .max(25)
          .meta({
            description:
              "Conditions that trigger a rule.\n\nSome consequences require specific conditions or don't require any condition.\nFor more information, see [Conditions](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#conditions).\n",
          })
          .exactOptional(),
        consequence: ConsequenceSchema,
        description: z
          .string()
          .meta({
            description:
              "Description of the rule's purpose to help you distinguish between different rules.",
            examples: ['Display a promotional banner'],
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the rule is active.' })
          .exactOptional(),
        validity: z
          .array(TimeRangeSchema)
          .meta({ description: 'Time periods when the rule is active.' })
          .exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        scope: z.string().exactOptional(),
        condition: ConditionSchema.meta({
          description:
            'Legacy field for a single condition. This field is maintained for backward compatibility \nwith older rules but should not be used in new implementations.\n',
          deprecated: true,
        }).exactOptional(),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameRulesObjectID: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        objectID: RuleIDSchema,
        forwardToReplicas: z.boolean().exactOptional(),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesBatch: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        forwardToReplicas: z.boolean().exactOptional(),
        clearExistingRules: z.boolean().exactOptional(),
        body: z.array(RuleSchema).meta({ description: 'Rules to add or replace.' }),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesClear: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        forwardToReplicas: z.boolean().exactOptional(),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesSearch: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        query: ParametersQuerySchema.exactOptional(),
        anchoring: AnchoringSchema.exactOptional(),
        context: z
          .string()
          .meta({
            description: 'Only return rules that match the context (exact match).',
            examples: ['mobile'],
          })
          .exactOptional(),
        page: ParametersPageSchema.exactOptional(),
        hitsPerPage: ParametersHitsPerPageSchema.exactOptional(),
        enabled: z
          .xor([
            z
              .boolean()
              .meta({
                description:
                  'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
              }),
            z.null(),
          ])
          .default(null)
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        hits: z.array(RuleSchema).meta({ description: 'Rules that matched the search criteria.' }),
        nbHits: z.int().meta({ description: 'Number of rules that matched the search criteria.' }),
        page: z.int().meta({ description: 'Current page.' }),
        nbPages: z.int().meta({ description: 'Number of pages.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1DictionariesDictionaryNameBatch: t.procedure
    .input(
      z.object({
        dictionaryName: DictionaryTypeSchema,
        clearExistingDictionaryEntries: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
          })
          .exactOptional(),
        requests: z
          .array(z.strictObject({ action: DictionaryActionSchema, body: DictionaryEntrySchema }))
          .meta({ description: 'List of additions and deletions to your dictionaries.' }),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1DictionariesDictionaryNameSearch: t.procedure
    .input(
      z.object({
        dictionaryName: DictionaryTypeSchema,
        query: QuerySchema,
        page: PageSchema.exactOptional(),
        hitsPerPage: HitsPerPageSchema.exactOptional(),
        language: SupportedLanguageSchema.exactOptional(),
      }),
    )
    .output(SearchDictionaryEntriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1DictionariesSettings: t.procedure
    .output(z.strictObject({ disableStandardEntries: StandardEntriesSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1DictionariesSettings: t.procedure
    .input(
      z
        .strictObject({ disableStandardEntries: StandardEntriesSchema })
        .meta({
          description: 'Turn on or off the built-in Algolia stop words for a specific language.\n',
        }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1DictionariesLanguages: t.procedure.output(z.record(z.string(), LanguagesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get1ClustersMapping: t.procedure
    .input(
      z.object({
        page: z
          .xor([z.int().min(0), z.null()])
          .default(null)
          .exactOptional(),
        hitsPerPage: z.int().default(100).exactOptional(),
      }),
    )
    .output(
      z
        .object({ userIDs: z.array(UserIdSchema).meta({ description: 'User IDs.' }) })
        .meta({ description: 'User ID data.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMapping: t.procedure
    .input(
      z
        .strictObject({ cluster: ClusterNameSchema })
        .meta({ description: 'Assign userID parameters.' }),
    )
    .output(
      z
        .strictObject({ createdAt: CreatedAtSchema })
        .meta({ description: 'Response and creation timestamp.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMappingBatch: t.procedure
    .input(
      z
        .strictObject({
          cluster: ClusterNameSchema,
          users: z
            .array(z.string())
            .meta({
              description: 'User IDs to assign.',
              examples: [['einstein', 'bohr', 'feynman']],
            }),
        })
        .meta({ description: 'Assign userID parameters.' }),
    )
    .output(
      z
        .strictObject({ createdAt: CreatedAtSchema })
        .meta({ description: 'Response and creation timestamp.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingTop: t.procedure
    .output(
      z
        .object({
          topUsers: z
            .array(z.record(z.string(), z.array(UserIdSchema)))
            .meta({
              description:
                'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
            }),
        })
        .meta({ description: 'User IDs and clusters.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingUserID: t.procedure
    .input(z.object({ userID: UserIDSchema }))
    .output(UserIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1ClustersMappingUserID: t.procedure
    .input(z.object({ userID: UserIDSchema }))
    .output(z.strictObject({ deletedAt: DeletedAtSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Clusters: t.procedure
    .output(
      z
        .object({
          topUsers: z
            .array(ClusterNameSchema)
            .meta({
              description:
                'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
            }),
        })
        .meta({ description: 'Clusters.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMappingSearch: t.procedure
    .input(
      z
        .strictObject({
          query: z.string(),
          clusterName: ClusterNameSchema.exactOptional(),
          page: PageSchema.exactOptional(),
          hitsPerPage: HitsPerPageSchema.exactOptional(),
        })
        .meta({ description: 'OK' }),
    )
    .output(
      z
        .object({
          hits: z
            .array(
              z.object({
                userID: UserIDSchema,
                clusterName: ClusterNameSchema,
                nbRecords: NbRecordsSchema,
                dataSize: DataSizeSchema,
                objectID: z
                  .string()
                  .meta({ description: 'userID of the requested user. Same as userID.' }),
                _highlightResult: z.object({
                  userID: HighlightResultSchema,
                  clusterName: HighlightResultSchema,
                }),
              }),
            )
            .meta({ description: 'User objects that match the query.' }),
          nbHits: NbHitsSchema,
          page: PageSchema,
          hitsPerPage: ParametersHitsPerPageSchema,
          updatedAt: UpdatedAtSchema,
        })
        .meta({ description: 'userIDs data.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingPending: t.procedure
    .input(z.object({ getClusters: z.boolean().exactOptional() }))
    .output(
      z.strictObject({
        pending: z
          .boolean()
          .meta({
            description: 'Whether there are clusters undergoing migration, creation, or deletion.',
          }),
        clusters: z
          .record(z.string(), z.array(z.string()))
          .meta({ description: 'Cluster pending mapping state: migrating, creating, deleting.\n' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1SecuritySources: t.procedure.output(SourcesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put1SecuritySources: t.procedure
    .input(SourcesSchema)
    .output(z.strictObject({ updatedAt: UpdatedAtSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1SecuritySourcesAppend: t.procedure
    .input(SourceSchema)
    .output(
      z
        .strictObject({ createdAt: CreatedAtSchema })
        .meta({ description: 'Response and creation timestamp.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1SecuritySourcesSource: t.procedure
    .input(z.object({ source: z.string().meta({ examples: ['10.0.0.1/32'] }) }))
    .output(z.strictObject({ deletedAt: DeletedAtSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Logs: t.procedure
    .input(
      z.object({
        offset: z.int().default(0).exactOptional(),
        length: z.int().max(1000).default(10).exactOptional(),
        indexName: z.xor([z.string(), z.null()]).exactOptional(),
        type: LogTypeSchema.exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        logs: z.array(
          z.object({
            cid: z
              .string()
              .meta({
                description:
                  "Correlation ID of the logged API request, also returned in that request's `Correlation-ID` response header.",
                examples: ['MyAppl-1tMcE-a7BqLm2Pd0Z'],
              })
              .exactOptional(),
            timestamp: z
              .string()
              .meta({
                description: 'Date and time of the API request, in RFC 3339 format.',
                examples: ['2023-03-08T12:34:56Z'],
              }),
            method: z
              .string()
              .meta({ description: 'HTTP method of the request.', examples: ['GET'] }),
            answer_code: z
              .string()
              .meta({ description: 'HTTP status code of the response.', examples: ['200'] }),
            query_body: z
              .string()
              .max(1000)
              .meta({
                description: 'Request body.',
                examples: [
                  '{\\n \\"requests\\": [\\n  {\\n   \\"indexName\\": \\"best_buy\\",\\n   \\"params\\": \\"query=&hitsPerPage=10&page=0&attributesToRetrieve=*&highlightPreTag=%3Cais-highlight-0000000000%3E&highlightPostTag=%3C%2Fais-highlight-0000000000%3E&getRankingInfo=1&facets=%5B%22brand%22%2C%22categories%22%2C%22free_shipping%22%2C%22type%22%5D&tagFilters=\\"\\n  }\\n ]\\n}\\n',
                ],
              }),
            answer: z
              .string()
              .max(1000)
              .meta({
                description: 'Response body.',
                examples: [
                  '\'n{\\n "results": [\\n  {\\n   "hits": [\\n    {\\n     "name": "Amazon - Fire TV Stick",\\n     "description": "Amazon Fire TV Stick connects to your TV\'s HDMI port. Just grab and go to enjoy Netflix, Prime Instant Video, Hulu Plus, YouTube.com, music, and much more.",\\n     "brand": "Amazon",\\n     "categories": [\\n      "TV & Home Theater",\\n      "Streaming Media Players"\\n     ],\\n     "hierarchicalCategories": {\\n      "lvl0": "TV & Home Theater",\\n      "lvl1": "TV & Home Theater > Streaming Media Players"\\n     },\\n     "type": "Streaming media player",\\n     "price": 39.99,\\n     "price_range": "1 }\\n   ]\\n  }\\n ]\\n}\'\n',
                ],
              }),
            url: z
              .string()
              .meta({ description: 'URL of the API endpoint.', examples: ['/1/indexes'] }),
            ip: z
              .ipv4()
              .meta({
                description: 'IP address of the client that performed the request.',
                examples: ['93.184.216.34'],
              }),
            query_headers: z
              .string()
              .meta({
                description: 'Request headers (API keys are obfuscated).',
                examples: [
                  'User-Agent: curl/7.24.0 (x86_64-apple-darwin12.0) libcurl/7.24.0 OpenSSL/0.9.8x zlib/1.2.5\\nHost: example.com\\nAccept: */*\\nContent-Type: application/json; charset=utf-8\\nX-Algolia-API-Key: 20f***************************\\nX-Algolia-Application-Id: MyApplicationID\\n',
                ],
              }),
            sha1: z
              .string()
              .meta({
                description: 'SHA1 signature of the log entry.',
                examples: ['26c53bd7e38ca71f4741b71994cd94a600b7ac68'],
              }),
            nb_api_calls: z
              .string()
              .meta({ description: 'Number of API requests.', examples: ['1'] })
              .exactOptional(),
            processing_time_ms: z
              .string()
              .meta({
                description:
                  "Processing time for the query in milliseconds.\nThis doesn't include latency due to the network.\n",
                examples: ['2'],
              }),
            index: z
              .string()
              .meta({ description: 'Index targeted by the query.', examples: ['products'] })
              .exactOptional(),
            query_params: z
              .string()
              .meta({
                description: 'Query parameters sent with the request.',
                examples: ['query=georgia&attributesToRetrieve=name,city,country'],
              })
              .exactOptional(),
            query_nb_hits: z
              .string()
              .meta({
                description: 'Number of search results (hits) returned for the query.',
                examples: ['1'],
              })
              .exactOptional(),
            inner_queries: z
              .array(
                z.object({
                  index_name: z
                    .string()
                    .meta({ description: 'Index targeted by the query.', examples: ['products'] })
                    .exactOptional(),
                  user_token: z
                    .string()
                    .meta({ description: 'A user identifier.', examples: ['93.189.166.128'] })
                    .exactOptional(),
                  query_id: z
                    .string()
                    .meta({
                      description: 'Unique query identifier.',
                      examples: ['96f59a3145dd9bd8963dc223950507c8'],
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Queries performed for the given request.' })
              .exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1TaskTaskID: t.procedure
    .input(
      z.object({
        taskID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1506303845001] }),
      }),
    )
    .output(GetTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameTaskTaskID: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        taskID: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1506303845001] }),
      }),
    )
    .output(GetTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameOperation: t.procedure
    .input(
      z.object({
        indexName: z.string().meta({ examples: ['ALGOLIA_INDEX_NAME'] }),
        operation: OperationTypeSchema,
        destination: IndexNameSchema,
        scope: z
          .array(ScopeTypeSchema)
          .meta({
            description:
              '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
          })
          .exactOptional(),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Indexes: t.procedure
    .input(
      z.object({
        page: z
          .xor([z.int().min(0), z.null()])
          .default(null)
          .exactOptional(),
        hitsPerPage: z.int().default(100).exactOptional(),
      }),
    )
    .output(ListIndicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
