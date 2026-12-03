import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        body: SearchParamsSchema,
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesQueries: t.procedure
    .input(
      v.strictObject({
        requests: v.array(SearchQuerySchema),
        strategy: v.optional(SearchStrategySchema),
      }),
    )
    .output(v.strictObject({ results: v.array(SearchResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameFacetsFacetNameQuery: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        facetName: v.string(),
        params: v.optional(ParamsAsStringSchema),
        facetQuery: v.optional(FacetQuerySchema),
        maxFacetHits: v.optional(MaxFacetHitsSchema),
      }),
    )
    .output(SearchForFacetValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameBrowse: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        body: BrowseParamsSchema,
      }),
    )
    .output(BrowseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexName: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }],
          }),
        ),
      }),
    )
    .output(
      v.strictObject({
        createdAt: CreatedAtSchema,
        taskID: TaskIDSchema,
        objectID: v.optional(ObjectIDSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexName: t.procedure
    .input(
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    )
    .output(
      v.pipe(
        v.strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }),
        v.description('Response, taskID, and deletion timestamp.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameObjectID: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: ObjectIDSchema,
        attributesToRetrieve: v.optional(v.array(v.string())),
      }),
    )
    .output(v.pipe(v.object({}), v.description('The requested record.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameObjectID: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: ObjectIDSchema,
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [{ objectID: 'blackTShirt', name: 'Black T-shirt', color: '#000000' }],
          }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.strictObject({
            taskID: TaskIDSchema,
            updatedAt: UpdatedAtSchema,
            objectID: ObjectIDSchema,
          }),
        ),
        v.description('Response, taskID, unique object identifier, and an update timestamp.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameObjectID: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: ObjectIDSchema,
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }),
        v.description('Response, taskID, and deletion timestamp.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameDeleteByQuery: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        facetFilters: v.optional(FacetFiltersSchema),
        filters: v.optional(FiltersSchema),
        numericFilters: v.optional(NumericFiltersSchema),
        tagFilters: v.optional(TagFiltersSchema),
        aroundLatLng: v.optional(AroundLatLngSchema),
        aroundRadius: v.optional(AroundRadiusSchema),
        insideBoundingBox: v.optional(InsideBoundingBoxSchema),
        insidePolygon: v.optional(InsidePolygonSchema),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameClear: t.procedure
    .input(
      v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameObjectIDPartial: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: ObjectIDSchema,
        createIfNotExists: v.optional(v.boolean(), true),
        body: v.pipe(v.object({}), v.description('Attributes to update.')),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.strictObject({
            taskID: TaskIDSchema,
            updatedAt: UpdatedAtSchema,
            objectID: ObjectIDSchema,
          }),
        ),
        v.description('Response, taskID, unique object identifier, and an update timestamp.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameBatch: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        requests: v.array(
          v.strictObject({
            action: ActionSchema,
            body: v.pipe(
              v.object({}),
              v.description('Operation arguments (varies with specified `action`).'),
              v.metadata({
                examples: [
                  {
                    name: 'Betty Jane McCamey',
                    company: 'Vita Foods Inc.',
                    email: 'betty@mccamey.com',
                  },
                ],
              }),
            ),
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
      v.pipe(
        v.strictObject({
          requests: v.array(
            v.strictObject({
              action: ActionSchema,
              body: v.optional(
                v.pipe(
                  v.object({}),
                  v.description('Operation arguments (varies with specified `action`).'),
                ),
              ),
              indexName: IndexNameSchema,
            }),
          ),
        }),
        v.description('Batch parameters.'),
      ),
    )
    .output(
      v.strictObject({
        taskID: v.pipe(
          v.record(v.string(), TaskIDSchema),
          v.description('Task IDs. One for each index.'),
        ),
        objectIDs: ObjectIDsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesObjects: t.procedure
    .input(
      v.pipe(
        v.strictObject({
          requests: v.array(
            v.pipe(
              v.strictObject({
                attributesToRetrieve: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
                    ),
                    v.metadata({ examples: [['author', 'title', 'content']] }),
                  ),
                ),
                objectID: v.pipe(
                  v.string(),
                  v.description('Object ID for the record to retrieve.'),
                  v.metadata({ examples: ['product-1'] }),
                ),
                indexName: v.pipe(
                  v.string(),
                  v.description('Index from which to retrieve the records.'),
                  v.metadata({ examples: ['books'] }),
                ),
              }),
              v.description('Request body for retrieving records.'),
            ),
          ),
        }),
        v.description('Request parameters.'),
      ),
    )
    .output(
      v.strictObject({
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('An optional status message.'),
            v.metadata({ examples: ['Index INDEX_NAME does not exist.'] }),
          ),
        ),
        results: v.pipe(
          v.array(
            v.pipe(
              v.nullable(v.object({})),
              v.description(
                "Retrieved record.\n\n`null` if the requested `objectID` doesn't exist in the index.\n",
              ),
            ),
          ),
          v.description('Retrieved records.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameSettings: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        getVersion: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(SettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameSettings: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        forwardToReplicas: v.optional(v.boolean()),
        body: IndexSettingsSchema,
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: v.pipe(v.string(), v.metadata({ examples: ['synonymID'] })),
      }),
    )
    .output(SynonymHitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: v.pipe(v.string(), v.metadata({ examples: ['synonymID'] })),
        forwardToReplicas: v.optional(v.boolean()),
        type: SynonymTypeSchema,
        synonyms: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Words or phrases considered equivalent.'),
            v.metadata({ examples: [['vehicle', 'auto']] }),
          ),
        ),
        input: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Word or phrase to appear in query strings (for [`onewaysynonym`s](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/one-way-synonyms)).',
            ),
            v.metadata({ examples: ['car'] }),
          ),
        ),
        word: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Word or phrase to appear in query strings (for [`altcorrection1` and `altcorrection2`](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-alternative-corrections)).',
            ),
            v.metadata({ examples: ['car'] }),
          ),
        ),
        corrections: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Words to be matched in records.'),
            v.metadata({ examples: [['vehicle', 'auto']] }),
          ),
        ),
        placeholder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '[Placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders) to be put inside records.\n',
            ),
            v.metadata({ examples: ['<Street>'] }),
          ),
        ),
        replacements: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Query words that will match the [placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders).',
            ),
            v.metadata({ examples: [['street', 'st']] }),
          ),
        ),
      }),
    )
    .output(v.strictObject({ taskID: TaskIDSchema, updatedAt: UpdatedAtSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameSynonymsObjectID: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: v.pipe(v.string(), v.metadata({ examples: ['synonymID'] })),
        forwardToReplicas: v.optional(v.boolean()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }),
        v.description('Response, taskID, and deletion timestamp.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsBatch: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        forwardToReplicas: v.optional(v.boolean()),
        replaceExistingSynonyms: v.optional(v.boolean()),
        body: SynonymHitsSchema,
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsClear: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        forwardToReplicas: v.optional(v.boolean()),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameSynonymsSearch: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        query: v.optional(QuerySchema),
        type: v.optional(SynonymTypeSchema),
        page: v.optional(PageSchema),
        hitsPerPage: v.optional(HitsPerPageSchema),
      }),
    )
    .output(SearchSynonymsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Keys: t.procedure
    .output(
      v.strictObject({
        keys: v.pipe(v.array(GetApiKeyResponseSchema), v.description('API keys.')),
      }),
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
    .input(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })) }))
    .output(GetApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1KeysKey: t.procedure
    .input(
      v.object({
        key: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })),
        acl: v.pipe(
          v.optional(v.array(AclSchema), []),
          v.description(
            "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
          ),
          v.metadata({ examples: [['search', 'addObject']] }),
        ),
        description: v.pipe(
          v.optional(v.string(), ''),
          v.description('Description of an API key to help you identify this API key.'),
          v.metadata({ examples: ['Used for indexing by the CLI'] }),
        ),
        indexes: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
          ),
          v.metadata({ examples: [['dev_*', 'prod_en_products']] }),
        ),
        maxHitsPerQuery: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description(
            'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
          ),
        ),
        maxQueriesPerIPPerHour: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description(
            "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
          ),
        ),
        queryParameters: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
          ),
          v.metadata({ examples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'] }),
        ),
        referers: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
          ),
          v.metadata({ examples: [['*algolia.com*']] }),
        ),
        validity: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description(
            "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
          ),
          v.metadata({ examples: [86400] }),
        ),
      }),
    )
    .output(v.strictObject({ key: KeyStringSchema, updatedAt: UpdatedAtSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1KeysKey: t.procedure
    .input(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })) }))
    .output(v.strictObject({ deletedAt: DeletedAtSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1KeysKeyRestore: t.procedure
    .input(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })) }))
    .output(AddApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameRulesObjectID: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: RuleIDSchema,
      }),
    )
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1IndexesIndexNameRulesObjectID: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: RuleIDSchema,
        forwardToReplicas: v.optional(v.boolean()),
        conditions: v.optional(
          v.pipe(
            v.pipe(v.array(ConditionSchema), v.minLength(0), v.maxLength(25)),
            v.description(
              "Conditions that trigger a rule.\n\nSome consequences require specific conditions or don't require any condition.\nFor more information, see [Conditions](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#conditions).\n",
            ),
          ),
        ),
        consequence: ConsequenceSchema,
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Description of the rule's purpose to help you distinguish between different rules.",
            ),
            v.metadata({ examples: ['Display a promotional banner'] }),
          ),
        ),
        enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether the rule is active.'),
        ),
        validity: v.optional(
          v.pipe(v.array(TimeRangeSchema), v.description('Time periods when the rule is active.')),
        ),
        tags: v.optional(v.array(v.string())),
        scope: v.optional(v.string()),
        condition: v.optional(
          v.pipe(
            ConditionSchema,
            v.description(
              'Legacy field for a single condition. This field is maintained for backward compatibility \nwith older rules but should not be used in new implementations.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1IndexesIndexNameRulesObjectID: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        objectID: RuleIDSchema,
        forwardToReplicas: v.optional(v.boolean()),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesBatch: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        forwardToReplicas: v.optional(v.boolean()),
        clearExistingRules: v.optional(v.boolean()),
        body: v.pipe(v.array(RuleSchema), v.description('Rules to add or replace.')),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesClear: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        forwardToReplicas: v.optional(v.boolean()),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameRulesSearch: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        query: v.optional(ParametersQuerySchema),
        anchoring: v.optional(AnchoringSchema),
        context: v.optional(
          v.pipe(
            v.string(),
            v.description('Only return rules that match the context (exact match).'),
            v.metadata({ examples: ['mobile'] }),
          ),
        ),
        page: v.optional(ParametersPageSchema),
        hitsPerPage: v.optional(ParametersHitsPerPageSchema),
        enabled: v.optional(
          v.union([
            v.pipe(
              v.boolean(),
              v.description(
                'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
              ),
            ),
            v.null(),
          ]),
          null,
        ),
      }),
    )
    .output(
      v.strictObject({
        hits: v.pipe(v.array(RuleSchema), v.description('Rules that matched the search criteria.')),
        nbHits: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of rules that matched the search criteria.'),
        ),
        page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page.')),
        nbPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1DictionariesDictionaryNameBatch: t.procedure
    .input(
      v.object({
        dictionaryName: DictionaryTypeSchema,
        clearExistingDictionaryEntries: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
          ),
        ),
        requests: v.pipe(
          v.array(v.strictObject({ action: DictionaryActionSchema, body: DictionaryEntrySchema })),
          v.description('List of additions and deletions to your dictionaries.'),
        ),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1DictionariesDictionaryNameSearch: t.procedure
    .input(
      v.object({
        dictionaryName: DictionaryTypeSchema,
        query: QuerySchema,
        page: v.optional(PageSchema),
        hitsPerPage: v.optional(HitsPerPageSchema),
        language: v.optional(SupportedLanguageSchema),
      }),
    )
    .output(SearchDictionaryEntriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1DictionariesSettings: t.procedure
    .output(v.strictObject({ disableStandardEntries: StandardEntriesSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put1DictionariesSettings: t.procedure
    .input(
      v.pipe(
        v.strictObject({ disableStandardEntries: StandardEntriesSchema }),
        v.description('Turn on or off the built-in Algolia stop words for a specific language.\n'),
      ),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1DictionariesLanguages: t.procedure.output(v.record(v.string(), LanguagesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get1ClustersMapping: t.procedure
    .input(
      v.object({
        page: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]), null),
        hitsPerPage: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .output(
      v.pipe(
        v.object({ userIDs: v.pipe(v.array(UserIdSchema), v.description('User IDs.')) }),
        v.description('User ID data.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMapping: t.procedure
    .input(
      v.pipe(
        v.strictObject({ cluster: ClusterNameSchema }),
        v.description('Assign userID parameters.'),
      ),
    )
    .output(
      v.pipe(
        v.strictObject({ createdAt: CreatedAtSchema }),
        v.description('Response and creation timestamp.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMappingBatch: t.procedure
    .input(
      v.pipe(
        v.strictObject({
          cluster: ClusterNameSchema,
          users: v.pipe(
            v.array(v.string()),
            v.description('User IDs to assign.'),
            v.metadata({ examples: [['einstein', 'bohr', 'feynman']] }),
          ),
        }),
        v.description('Assign userID parameters.'),
      ),
    )
    .output(
      v.pipe(
        v.strictObject({ createdAt: CreatedAtSchema }),
        v.description('Response and creation timestamp.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingTop: t.procedure
    .output(
      v.pipe(
        v.object({
          topUsers: v.pipe(
            v.array(v.record(v.string(), v.array(UserIdSchema))),
            v.description(
              'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
            ),
          ),
        }),
        v.description('User IDs and clusters.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingUserID: t.procedure
    .input(v.object({ userID: UserIDSchema }))
    .output(UserIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1ClustersMappingUserID: t.procedure
    .input(v.object({ userID: UserIDSchema }))
    .output(v.strictObject({ deletedAt: DeletedAtSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Clusters: t.procedure
    .output(
      v.pipe(
        v.object({
          topUsers: v.pipe(
            v.array(ClusterNameSchema),
            v.description(
              'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
            ),
          ),
        }),
        v.description('Clusters.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1ClustersMappingSearch: t.procedure
    .input(
      v.pipe(
        v.strictObject({
          query: v.string(),
          clusterName: v.optional(ClusterNameSchema),
          page: v.optional(PageSchema),
          hitsPerPage: v.optional(HitsPerPageSchema),
        }),
        v.description('OK'),
      ),
    )
    .output(
      v.pipe(
        v.object({
          hits: v.pipe(
            v.array(
              v.object({
                userID: UserIDSchema,
                clusterName: ClusterNameSchema,
                nbRecords: NbRecordsSchema,
                dataSize: DataSizeSchema,
                objectID: v.pipe(
                  v.string(),
                  v.description('userID of the requested user. Same as userID.'),
                ),
                _highlightResult: v.object({
                  userID: HighlightResultSchema,
                  clusterName: HighlightResultSchema,
                }),
              }),
            ),
            v.description('User objects that match the query.'),
          ),
          nbHits: NbHitsSchema,
          page: PageSchema,
          hitsPerPage: ParametersHitsPerPageSchema,
          updatedAt: UpdatedAtSchema,
        }),
        v.description('userIDs data.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1ClustersMappingPending: t.procedure
    .input(v.partial(v.object({ getClusters: v.boolean() })))
    .output(
      v.strictObject({
        pending: v.pipe(
          v.boolean(),
          v.description('Whether there are clusters undergoing migration, creation, or deletion.'),
        ),
        clusters: v.optional(
          v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description('Cluster pending mapping state: migrating, creating, deleting.\n'),
          ),
        ),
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
    .output(v.strictObject({ updatedAt: UpdatedAtSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1SecuritySourcesAppend: t.procedure
    .input(SourceSchema)
    .output(
      v.pipe(
        v.strictObject({ createdAt: CreatedAtSchema }),
        v.description('Response and creation timestamp.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete1SecuritySourcesSource: t.procedure
    .input(v.object({ source: v.pipe(v.string(), v.metadata({ examples: ['10.0.0.1/32'] })) }))
    .output(v.strictObject({ deletedAt: DeletedAtSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Logs: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        length: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1000)), 10),
        indexName: v.optional(v.union([v.string(), v.null()])),
        type: v.optional(LogTypeSchema),
      }),
    )
    .output(
      v.strictObject({
        logs: v.array(
          v.object({
            cid: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "Correlation ID of the logged API request, also returned in that request's `Correlation-ID` response header.",
                ),
                v.metadata({ examples: ['MyAppl-1tMcE-a7BqLm2Pd0Z'] }),
              ),
            ),
            timestamp: v.pipe(
              v.string(),
              v.description('Date and time of the API request, in RFC 3339 format.'),
              v.metadata({ examples: ['2023-03-08T12:34:56Z'] }),
            ),
            method: v.pipe(
              v.string(),
              v.description('HTTP method of the request.'),
              v.metadata({ examples: ['GET'] }),
            ),
            answer_code: v.pipe(
              v.string(),
              v.description('HTTP status code of the response.'),
              v.metadata({ examples: ['200'] }),
            ),
            query_body: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Request body.'),
              v.metadata({
                examples: [
                  '{\\n \\"requests\\": [\\n  {\\n   \\"indexName\\": \\"best_buy\\",\\n   \\"params\\": \\"query=&hitsPerPage=10&page=0&attributesToRetrieve=*&highlightPreTag=%3Cais-highlight-0000000000%3E&highlightPostTag=%3C%2Fais-highlight-0000000000%3E&getRankingInfo=1&facets=%5B%22brand%22%2C%22categories%22%2C%22free_shipping%22%2C%22type%22%5D&tagFilters=\\"\\n  }\\n ]\\n}\\n',
                ],
              }),
            ),
            answer: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description('Response body.'),
              v.metadata({
                examples: [
                  '\'n{\\n "results": [\\n  {\\n   "hits": [\\n    {\\n     "name": "Amazon - Fire TV Stick",\\n     "description": "Amazon Fire TV Stick connects to your TV\'s HDMI port. Just grab and go to enjoy Netflix, Prime Instant Video, Hulu Plus, YouTube.com, music, and much more.",\\n     "brand": "Amazon",\\n     "categories": [\\n      "TV & Home Theater",\\n      "Streaming Media Players"\\n     ],\\n     "hierarchicalCategories": {\\n      "lvl0": "TV & Home Theater",\\n      "lvl1": "TV & Home Theater > Streaming Media Players"\\n     },\\n     "type": "Streaming media player",\\n     "price": 39.99,\\n     "price_range": "1 }\\n   ]\\n  }\\n ]\\n}\'\n',
                ],
              }),
            ),
            url: v.pipe(
              v.string(),
              v.description('URL of the API endpoint.'),
              v.metadata({ examples: ['/1/indexes'] }),
            ),
            ip: v.pipe(
              v.pipe(v.string(), v.ipv4()),
              v.description('IP address of the client that performed the request.'),
              v.metadata({ examples: ['93.184.216.34'] }),
            ),
            query_headers: v.pipe(
              v.string(),
              v.description('Request headers (API keys are obfuscated).'),
              v.metadata({
                examples: [
                  'User-Agent: curl/7.24.0 (x86_64-apple-darwin12.0) libcurl/7.24.0 OpenSSL/0.9.8x zlib/1.2.5\\nHost: example.com\\nAccept: */*\\nContent-Type: application/json; charset=utf-8\\nX-Algolia-API-Key: 20f***************************\\nX-Algolia-Application-Id: MyApplicationID\\n',
                ],
              }),
            ),
            sha1: v.pipe(
              v.string(),
              v.description('SHA1 signature of the log entry.'),
              v.metadata({ examples: ['26c53bd7e38ca71f4741b71994cd94a600b7ac68'] }),
            ),
            nb_api_calls: v.optional(
              v.pipe(
                v.string(),
                v.description('Number of API requests.'),
                v.metadata({ examples: ['1'] }),
              ),
            ),
            processing_time_ms: v.pipe(
              v.string(),
              v.description(
                "Processing time for the query in milliseconds.\nThis doesn't include latency due to the network.\n",
              ),
              v.metadata({ examples: ['2'] }),
            ),
            index: v.optional(
              v.pipe(
                v.string(),
                v.description('Index targeted by the query.'),
                v.metadata({ examples: ['products'] }),
              ),
            ),
            query_params: v.optional(
              v.pipe(
                v.string(),
                v.description('Query parameters sent with the request.'),
                v.metadata({ examples: ['query=georgia&attributesToRetrieve=name,city,country'] }),
              ),
            ),
            query_nb_hits: v.optional(
              v.pipe(
                v.string(),
                v.description('Number of search results (hits) returned for the query.'),
                v.metadata({ examples: ['1'] }),
              ),
            ),
            inner_queries: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      index_name: v.pipe(
                        v.string(),
                        v.description('Index targeted by the query.'),
                        v.metadata({ examples: ['products'] }),
                      ),
                      user_token: v.pipe(
                        v.string(),
                        v.description('A user identifier.'),
                        v.metadata({ examples: ['93.189.166.128'] }),
                      ),
                      query_id: v.pipe(
                        v.string(),
                        v.description('Unique query identifier.'),
                        v.metadata({ examples: ['96f59a3145dd9bd8963dc223950507c8'] }),
                      ),
                    }),
                  ),
                ),
                v.description('Queries performed for the given request.'),
              ),
            ),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1TaskTaskID: t.procedure
    .input(
      v.object({
        taskID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1506303845001] }),
        ),
      }),
    )
    .output(GetTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1IndexesIndexNameTaskTaskID: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        taskID: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1506303845001] }),
        ),
      }),
    )
    .output(GetTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post1IndexesIndexNameOperation: t.procedure
    .input(
      v.object({
        indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
        operation: OperationTypeSchema,
        destination: IndexNameSchema,
        scope: v.optional(
          v.pipe(
            v.array(ScopeTypeSchema),
            v.description(
              '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
            ),
          ),
        ),
      }),
    )
    .output(UpdatedAtResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get1Indexes: t.procedure
    .input(
      v.object({
        page: v.optional(v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]), null),
        hitsPerPage: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .output(ListIndicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
