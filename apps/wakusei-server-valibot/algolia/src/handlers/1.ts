import { os } from '@orpc/server'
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
  SynonymTypeSchema,
  TagFiltersSchema,
  TaskIDSchema,
  TimeRangeSchema,
  UpdatedAtResponseSchema,
  UpdatedAtSchema,
  UserIDSchema,
  UserIdSchema,
} from '../components'

export const post1IndexesIndexNameQuery = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/query',
    tags: ['search'],
    summary: 'Search an index',
    description:
      'Searches a single index and returns matching search results as hits.\n\nThis method lets you retrieve up to 1,000 hits.\nIf you need more, use the [`browse` operation](https://www.algolia.com/doc/rest-api/search/browse) or increase the `paginatedLimitedTo` index setting.\n',
  })
  .input(
    v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesQueries = os
  .route({
    method: 'POST',
    path: '/1/indexes/*/queries',
    tags: ['search'],
    summary: 'Search multiple queries',
    description:
      'Runs multiple search queries against one or more indices in a single API request.\n\nUse cases include:\n\n- Searching different indices, such as products and marketing content.\n- Run multiple queries on the same index with different parameters or filters.\n\nIf you know the expected result type, use the `searchForHits` or `searchForFacets` helper to simplify the response format.\n',
  })
  .input(
    v.strictObject({
      requests: v.array(SearchQuerySchema),
      strategy: v.optional(SearchStrategySchema),
    }),
  )
  .output(v.strictObject({ results: v.array(SearchResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameFacetsFacetNameQuery = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/facets/{facetName}/query',
    tags: ['search'],
    summary: 'Search for facet values',
    description:
      "Searches for values of a specified facet attribute.\n\n- By default, facet values are sorted by decreasing count.\n  You can adjust this with the `sortFacetValueBy` parameter.\n- Searching for facet values doesn't work if you have **more than 65 searchable facets and searchable attributes combined**.\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameBrowse = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/browse',
    tags: ['search'],
    summary: 'Browse for records',
    description:
      "Retrieves records from an index, up to 1,000 per request.\n\nSearching returns _hits_ (records augmented with highlighting and ranking details).\nBrowsing returns matching records only.\nUse browse to export your indices.\n\n- The Analytics API doesn't collect data when using `browse`.\n- Records are ranked by attributes and custom ranking.\n- There's no ranking for typo tolerance, number of matched words, proximity, or geo distance.\n\nBrowse requests automatically apply these settings:\n\n- `advancedSyntax`: `false`\n- `attributesToHighlight`: `[]`\n- `attributesToSnippet`: `[]`\n- `distinct`: `false`\n- `enablePersonalization`: `false`\n- `enableRules`: `false`\n- `facets`: `[]`\n- `getRankingInfo`: `false`\n- `ignorePlurals`: `false`\n- `optionalFilters`: `[]`\n- `typoTolerance`: `true` or `false` (`min` and `strict` evaluate to `true`)\n\nIf you send these parameters with your browse requests, they're ignored.\n",
  })
  .input(
    v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
  )
  .output(BrowseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexName = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}',
    tags: ['search'],
    summary: 'Add a new record (with auto-generated object ID)',
    description:
      "Adds a record to an index or replaces it.\n\n- If the record doesn't have an object ID, a new record with an auto-generated object ID is added to your index.\n- If a record with the specified object ID exists, the existing record is replaced.\n- If a record with the specified object ID doesn't exist, a new record is added to your index.\n- If you add a record to an index that doesn't exist yet, a new index is created.\n\nTo update _some_ attributes of a record, use the [`partial` operation](https://www.algolia.com/doc/rest-api/search/partial-update-object).\nTo add, update, or replace multiple records, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
    successStatus: 201,
  })
  .input(
    v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
  )
  .output(
    v.strictObject({
      createdAt: CreatedAtSchema,
      taskID: TaskIDSchema,
      objectID: v.optional(ObjectIDSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete1IndexesIndexName = os
  .route({
    method: 'DELETE',
    path: '/1/indexes/{indexName}',
    tags: ['search'],
    summary: 'Delete an index',
    description:
      "Deletes an index and all its settings.\n\n- Deleting an index doesn't delete its analytics data.\n- If you try to delete a non-existing index, the operation is ignored without warning.\n- If the index you want to delete has replica indices, the replicas become independent indices.\n- If the index you want to delete is a replica index, you must first unlink it from its primary index before you can delete it.\n  For more information, see [Delete replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/deleting-replicas).\n",
  })
  .input(
    v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
  )
  .output(
    v.pipe(
      v.strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }),
      v.description('Response, taskID, and deletion timestamp.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1IndexesIndexNameObjectID = os
  .route({
    method: 'GET',
    path: '/1/indexes/{indexName}/{objectID}',
    tags: ['search'],
    summary: 'Retrieve a record',
    description:
      'Retrieves one record by its object ID.\n\nTo retrieve more than one record, use the [`objects` operation](https://www.algolia.com/doc/rest-api/search/get-objects).\n',
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      objectID: ObjectIDSchema,
      attributesToRetrieve: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.pipe(v.object({}), v.description('The requested record.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put1IndexesIndexNameObjectID = os
  .route({
    method: 'PUT',
    path: '/1/indexes/{indexName}/{objectID}',
    tags: ['search'],
    summary: 'Add or replace a record',
    description:
      'If a record with the specified object ID exists, the existing record is replaced.\nOtherwise, a new record is added to the index.\n\nIf you want to use auto-generated object IDs, use the [`saveObject` operation](https://www.algolia.com/doc/rest-api/search/save-object).\nTo update _some_ attributes of an existing record, use the [`partial` operation](https://www.algolia.com/doc/rest-api/search/partial-update-object) instead.\nTo add, update, or replace multiple records, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\n',
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      objectID: ObjectIDSchema,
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete1IndexesIndexNameObjectID = os
  .route({
    method: 'DELETE',
    path: '/1/indexes/{indexName}/{objectID}',
    tags: ['search'],
    summary: 'Delete a record',
    description:
      'Deletes a record by its object ID.\n\nTo delete more than one record, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\nTo delete records matching a query, use the [`deleteBy` operation](https://www.algolia.com/doc/rest-api/search/delete-by).\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameDeleteByQuery = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/deleteByQuery',
    tags: ['search'],
    summary: 'Delete records matching a filter',
    description:
      "This operation doesn't accept empty filters.\n\nThis operation is resource-intensive.\nUse it only if you can't get the object IDs of the records you want to delete.\nIt's more efficient to get a list of object IDs with the [`browse` operation](https://www.algolia.com/doc/rest-api/search/browse),\nand then delete the records using the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameClear = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/clear',
    tags: ['search'],
    summary: 'Delete all records from an index',
    description:
      'Deletes only the records from an index while keeping settings, synonyms, and rules.\nThis operation is resource-intensive and subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n',
  })
  .input(
    v.object({ indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })) }),
  )
  .output(UpdatedAtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameObjectIDPartial = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/{objectID}/partial',
    tags: ['search'],
    summary: 'Add or update attributes',
    description:
      "Adds new attributes to a record, or updates existing ones.\n\n- If a record with the specified object ID doesn't exist,\n  a new record is added to the index **if** `createIfNotExists` is true.\n- If the index doesn't exist yet, this method creates a new index.\n- Use first-level attributes only. Nested attributes aren't supported.\n  If you specify a nested attribute, this operation replaces its first-level ancestor.\n\nTo update attributes without replacing the full record, use these built-in operations.\nThese operations are useful when the initial data isn't available.\n\n- `Increment`: increment a numeric attribute.\n- `Decrement`: decrement a numeric attribute.\n- `Add`: append a number or string element to an array attribute.\n- `Remove`: remove all matching number or string elements from an array attribute made of numbers or strings.\n- `AddUnique`: add a number or string element to an array attribute made of numbers or strings only if it's not already present.\n- `IncrementFrom`: increment a numeric integer attribute only if the provided value matches the current value. Otherwise, the update is ignored.\n  Example: If you pass an `IncrementFrom` value of 2 for the `version` attribute but the current value is 1, the API ignores the update.\n  If the object doesn't exist, the API only creates it if you pass an `IncrementFrom` value of 0.\n- `IncrementSet`: increment a numeric integer attribute only if the provided value is greater than the current value. Otherwise, the update is ignored.\n  Example: If you pass an `IncrementSet` value of 2 for the `version` attribute and the current value is 1, the API updates the object.\n  If the object doesn't exist yet, the API only creates it if you pass an `IncrementSet` value greater than 0.\n\nSpecify an operation by providing an object with the attribute to update as the key and its value as an object with these properties:\n\n- `_operation`: the operation to apply on the attribute.\n- `value`: the right-hand side argument to the operation, for example, increment or decrement step, or a value to add or remove.\n\nWhen updating multiple attributes or using multiple operations targeting the same record, use a single partial update for faster processing.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      objectID: ObjectIDSchema,
      createIfNotExists: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameBatch = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/batch',
    tags: ['search'],
    summary: 'Batch indexing operations on one index',
    description:
      "Adds, updates, or deletes records in one index with a single API request.\n\nBatching index updates reduces latency and increases data integrity.\n\n- Actions are applied in the order they're specified.\n- Actions are equivalent to the individual API requests of the same name.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesBatch = os
  .route({
    method: 'POST',
    path: '/1/indexes/*/batch',
    tags: ['search'],
    summary: 'Batch indexing operations on multiple indices',
    description:
      'Adds, updates, or deletes records in multiple indices with a single API request.\n\n- Actions are applied in the order they are specified.\n- Actions are equivalent to the individual API requests of the same name.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesObjects = os
  .route({
    method: 'POST',
    path: '/1/indexes/*/objects',
    tags: ['search'],
    summary: 'Retrieve records',
    description:
      'Retrieves one or more records, potentially from different indices.\n\nRecords are returned in the same order as the requests.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1IndexesIndexNameSettings = os
  .route({
    method: 'GET',
    path: '/1/indexes/{indexName}/settings',
    tags: ['search'],
    summary: 'Retrieve index settings',
    description: 'Retrieves an object with non-null index settings.',
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      getVersion: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(SettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put1IndexesIndexNameSettings = os
  .route({
    method: 'PUT',
    path: '/1/indexes/{indexName}/settings',
    tags: ['search'],
    summary: 'Update index settings',
    description:
      "Update the specified index settings.\n\nIndex settings that you don't specify are left unchanged.\nSpecify `null` to reset a setting to its default value.\n\nFor best performance, update the index settings before you add new records to your index.\n",
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      forwardToReplicas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UpdatedAtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1IndexesIndexNameSynonymsObjectID = os
  .route({
    method: 'GET',
    path: '/1/indexes/{indexName}/synonyms/{objectID}',
    tags: ['search'],
    summary: 'Retrieve a synonym',
    description:
      'Retrieves a synonym by its ID.\nTo find the object IDs for your synonyms,\nuse the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-synonyms).\n',
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      objectID: v.pipe(v.string(), v.metadata({ examples: ['synonymID'] })),
    }),
  )
  .output(SynonymHitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put1IndexesIndexNameSynonymsObjectID = os
  .route({
    method: 'PUT',
    path: '/1/indexes/{indexName}/synonyms/{objectID}',
    tags: ['search'],
    summary: 'Create or replace a synonym',
    description:
      "If a synonym with the specified object ID doesn't exist, Algolia adds a new one.\nOtherwise, the existing synonym is replaced.\nTo add multiple synonyms in a single API request, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/save-synonyms).\n",
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      objectID: v.pipe(v.string(), v.metadata({ examples: ['synonymID'] })),
      forwardToReplicas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete1IndexesIndexNameSynonymsObjectID = os
  .route({
    method: 'DELETE',
    path: '/1/indexes/{indexName}/synonyms/{objectID}',
    tags: ['search'],
    summary: 'Delete a synonym',
    description:
      'Deletes a synonym by its ID.\nTo find the object IDs of your synonyms, use the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-synonyms).\n',
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      objectID: v.pipe(v.string(), v.metadata({ examples: ['synonymID'] })),
      forwardToReplicas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.strictObject({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema }),
      v.description('Response, taskID, and deletion timestamp.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameSynonymsBatch = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/synonyms/batch',
    tags: ['search'],
    summary: 'Create or replace synonyms',
    description:
      "If a synonym with the `objectID` doesn't exist, Algolia adds a new one.\nOtherwise, existing synonyms are replaced.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      forwardToReplicas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      replaceExistingSynonyms: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UpdatedAtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameSynonymsClear = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/synonyms/clear',
    tags: ['search'],
    summary: 'Delete all synonyms',
    description: 'Deletes all synonyms from the index.',
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      forwardToReplicas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UpdatedAtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameSynonymsSearch = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/synonyms/search',
    tags: ['search'],
    summary: 'Search for synonyms',
    description: 'Searches for synonyms in your index.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1Keys = os
  .route({
    method: 'GET',
    path: '/1/keys',
    tags: ['search'],
    summary: 'List API keys',
    description:
      'Lists all API keys associated with your Algolia application, including their permissions and restrictions.',
  })
  .output(
    v.strictObject({ keys: v.pipe(v.array(GetApiKeyResponseSchema), v.description('API keys.')) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1Keys = os
  .route({
    method: 'POST',
    path: '/1/keys',
    tags: ['search'],
    summary: 'Create an API key',
    description: 'Creates a new API key with specific permissions and restrictions.',
  })
  .input(ApiKeySchema)
  .output(AddApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1KeysKey = os
  .route({
    method: 'GET',
    path: '/1/keys/{key}',
    tags: ['search'],
    summary: 'Retrieve API key permissions',
    description:
      "Gets the permissions and restrictions of an API key.\n\nWhen authenticating with the admin API key, you can request information for any of your application's keys.\nWhen authenticating with other API keys, you can only retrieve information for that key,\nwith the description replaced by `<redacted>`.\n",
  })
  .input(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })) }))
  .output(GetApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put1KeysKey = os
  .route({
    method: 'PUT',
    path: '/1/keys/{key}',
    tags: ['search'],
    summary: 'Update an API key',
    description:
      'Replaces the permissions of an existing API key.\n\nAny unspecified attribute resets that attribute to its default value.\n',
  })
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
      description: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description('Description of an API key to help you identify this API key.'),
          v.metadata({ examples: ['Used for indexing by the CLI'] }),
        ),
      ),
      indexes: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
          ),
          v.metadata({ examples: [['dev_*', 'prod_en_products']] }),
        ),
      ),
      maxHitsPerQuery: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description(
            'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
          ),
        ),
      ),
      maxQueriesPerIPPerHour: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description(
            "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
          ),
        ),
      ),
      queryParameters: v.optional(
        v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
          ),
          v.metadata({ examples: ['typoTolerance=strict&restrictSources=192.168.1.0/24'] }),
        ),
      ),
      referers: v.optional(
        v.pipe(
          v.optional(v.array(v.string()), []),
          v.description(
            'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
          ),
          v.metadata({ examples: [['*algolia.com*']] }),
        ),
      ),
      validity: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description(
            "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
          ),
          v.metadata({ examples: [86400] }),
        ),
      ),
    }),
  )
  .output(v.strictObject({ key: KeyStringSchema, updatedAt: UpdatedAtSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete1KeysKey = os
  .route({
    method: 'DELETE',
    path: '/1/keys/{key}',
    tags: ['search'],
    summary: 'Delete an API key',
    description: 'Deletes the API key.',
  })
  .input(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })) }))
  .output(v.strictObject({ deletedAt: DeletedAtSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1KeysKeyRestore = os
  .route({
    method: 'POST',
    path: '/1/keys/{key}/restore',
    tags: ['search'],
    summary: 'Restore an API key',
    description:
      "Restores a deleted API key.\n\nRestoring resets the `validity` attribute to `0`.\n\nAlgolia stores up to 1,000 API keys per application.\nIf you create more, the oldest API keys are deleted and can't be restored.\n",
  })
  .input(v.object({ key: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_API_KEY'] })) }))
  .output(AddApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1IndexesIndexNameRulesObjectID = os
  .route({
    method: 'GET',
    path: '/1/indexes/{indexName}/rules/{objectID}',
    tags: ['search'],
    summary: 'Retrieve a rule',
    description:
      'Retrieves a rule by its ID.\nTo find the object ID of rules, use the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-rules).\n',
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      objectID: RuleIDSchema,
    }),
  )
  .output(RuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put1IndexesIndexNameRulesObjectID = os
  .route({
    method: 'PUT',
    path: '/1/indexes/{indexName}/rules/{objectID}',
    tags: ['search'],
    summary: 'Create or replace a rule',
    description:
      "If a rule with the specified object ID doesn't exist, it's created.\nOtherwise, the existing rule is replaced.\n\nTo create or update more than one rule, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/save-rules).\n",
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      objectID: RuleIDSchema,
      forwardToReplicas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
      enabled: v.optional(
        v.pipe(v.optional(v.boolean(), true), v.description('Whether the rule is active.')),
      ),
      validity: v.optional(
        v.pipe(v.array(TimeRangeSchema), v.description('Time periods when the rule is active.')),
      ),
      tags: v.optional(v.array(v.string())),
      scope: v.optional(v.string()),
      condition: v.optional(ConditionSchema),
    }),
  )
  .output(UpdatedAtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete1IndexesIndexNameRulesObjectID = os
  .route({
    method: 'DELETE',
    path: '/1/indexes/{indexName}/rules/{objectID}',
    tags: ['search'],
    summary: 'Delete a rule',
    description:
      'Deletes a rule by its ID.\nTo find the object ID for rules,\nuse the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-rules).\n',
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      objectID: RuleIDSchema,
      forwardToReplicas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UpdatedAtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameRulesBatch = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/rules/batch',
    tags: ['search'],
    summary: 'Create or update rules',
    description:
      "Create or update multiple rules.\n\nIf a rule with the specified object ID doesn't exist, Algolia creates a new one.\nOtherwise, existing rules are replaced.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      forwardToReplicas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      clearExistingRules: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UpdatedAtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameRulesClear = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/rules/clear',
    tags: ['search'],
    summary: 'Delete all rules',
    description: 'Deletes all rules from the index.',
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      forwardToReplicas: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(UpdatedAtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameRulesSearch = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/rules/search',
    tags: ['search'],
    summary: 'Search for rules',
    description: 'Searches for rules in your index.',
  })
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
        v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1DictionariesDictionaryNameBatch = os
  .route({
    method: 'POST',
    path: '/1/dictionaries/{dictionaryName}/batch',
    tags: ['search'],
    summary: 'Add or delete dictionary entries',
    description:
      'Adds or deletes multiple entries from your plurals, segmentation, or stop word dictionaries.',
  })
  .input(
    v.object({
      dictionaryName: DictionaryTypeSchema,
      clearExistingDictionaryEntries: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
          ),
        ),
      ),
      requests: v.pipe(
        v.array(v.strictObject({ action: DictionaryActionSchema, body: DictionaryEntrySchema })),
        v.description('List of additions and deletions to your dictionaries.'),
      ),
    }),
  )
  .output(UpdatedAtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1DictionariesDictionaryNameSearch = os
  .route({
    method: 'POST',
    path: '/1/dictionaries/{dictionaryName}/search',
    tags: ['search'],
    summary: 'Search dictionary entries',
    description: 'Searches for standard and custom dictionary entries.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1DictionariesSettings = os
  .route({
    method: 'GET',
    path: '/1/dictionaries/*/settings',
    tags: ['search'],
    summary: 'Retrieve dictionary settings',
    description: 'Retrieves the languages for which standard dictionary entries are turned off.',
  })
  .output(v.strictObject({ disableStandardEntries: StandardEntriesSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put1DictionariesSettings = os
  .route({
    method: 'PUT',
    path: '/1/dictionaries/*/settings',
    tags: ['search'],
    summary: 'Update dictionary settings',
    description: 'Turns standard stop word dictionary entries on or off for a given language.',
  })
  .input(
    v.pipe(
      v.strictObject({ disableStandardEntries: StandardEntriesSchema }),
      v.description('Turn on or off the built-in Algolia stop words for a specific language.\n'),
    ),
  )
  .output(UpdatedAtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1DictionariesLanguages = os
  .route({
    method: 'GET',
    path: '/1/dictionaries/*/languages',
    tags: ['search'],
    summary: 'List available languages',
    description:
      'Lists supported languages with their supported dictionary types and number of custom entries.\n',
  })
  .output(v.record(v.string(), LanguagesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1ClustersMapping = os
  .route({
    method: 'GET',
    path: '/1/clusters/mapping',
    tags: ['search'],
    summary: 'List user IDs',
    description:
      "Lists the userIDs assigned to a multi-cluster application.\n\nSince it can take a few seconds to get the data from the different clusters,\nthe response isn't real-time.\n",
    deprecated: true,
  })
  .input(
    v.object({
      page: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          null,
        ),
      ),
      hitsPerPage: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.object({ userIDs: v.pipe(v.array(UserIdSchema), v.description('User IDs.')) }),
      v.description('User ID data.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1ClustersMapping = os
  .route({
    method: 'POST',
    path: '/1/clusters/mapping',
    tags: ['search'],
    summary: 'Assign or move a user ID',
    description:
      'Assigns or moves a user ID to a cluster.\n\nThe time it takes to move a user is proportional to the amount of data linked to the user ID.\n',
    deprecated: true,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1ClustersMappingBatch = os
  .route({
    method: 'POST',
    path: '/1/clusters/mapping/batch',
    tags: ['search'],
    summary: 'Assign multiple userIDs',
    description:
      "Assigns multiple user IDs to a cluster.\n\n**You can't move users with this operation**.\n",
    deprecated: true,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1ClustersMappingTop = os
  .route({
    method: 'GET',
    path: '/1/clusters/mapping/top',
    tags: ['search'],
    summary: 'Get top user IDs',
    description:
      "Get the IDs of the 10 users with the highest number of records per cluster.\n\nSince it can take a few seconds to get the data from the different clusters,\nthe response isn't real-time.\n",
    deprecated: true,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1ClustersMappingUserID = os
  .route({
    method: 'GET',
    path: '/1/clusters/mapping/{userID}',
    tags: ['search'],
    summary: 'Retrieve user ID',
    description:
      "Returns the user ID data stored in the mapping.\n\nSince it can take a few seconds to get the data from the different clusters,\nthe response isn't real-time.\n",
    deprecated: true,
  })
  .input(v.object({ userID: UserIDSchema }))
  .output(UserIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete1ClustersMappingUserID = os
  .route({
    method: 'DELETE',
    path: '/1/clusters/mapping/{userID}',
    tags: ['search'],
    summary: 'Delete user ID',
    description: 'Deletes a user ID and its associated data from the clusters.',
    deprecated: true,
  })
  .input(v.object({ userID: UserIDSchema }))
  .output(v.strictObject({ deletedAt: DeletedAtSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1Clusters = os
  .route({
    method: 'GET',
    path: '/1/clusters',
    tags: ['search'],
    summary: 'List clusters',
    description: 'Lists the available clusters in a multi-cluster setup.',
    deprecated: true,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1ClustersMappingSearch = os
  .route({
    method: 'POST',
    path: '/1/clusters/mapping/search',
    tags: ['search'],
    summary: 'Search for user IDs',
    description:
      "Since it can take a few seconds to get the data from the different clusters,\nthe response isn't real-time.\n\nTo ensure rapid updates, the user IDs index isn't built at the same time as the mapping. Instead, it's built every 12 hours, at the same time as the update of user ID usage. For example, if you add or move a user ID, the search will show an old value until the next time the mapping is rebuilt (every 12 hours).\n",
    deprecated: true,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1ClustersMappingPending = os
  .route({
    method: 'GET',
    path: '/1/clusters/mapping/pending',
    tags: ['search'],
    summary: 'Get migration and user mapping status',
    description:
      'To determine when the time-consuming process of creating a large batch of users or migrating users from one cluster to another is complete, this operation retrieves the status of the process.\n',
    deprecated: true,
  })
  .input(
    v.object({
      getClusters: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1SecuritySources = os
  .route({
    method: 'GET',
    path: '/1/security/sources',
    tags: ['search'],
    summary: 'List allowed sources',
    description: 'Retrieves all allowed IP addresses with access to your application.',
  })
  .output(SourcesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put1SecuritySources = os
  .route({
    method: 'PUT',
    path: '/1/security/sources',
    tags: ['search'],
    summary: 'Replace allowed sources',
    description: 'Replaces the list of allowed sources.',
  })
  .input(SourcesSchema)
  .output(v.strictObject({ updatedAt: UpdatedAtSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1SecuritySourcesAppend = os
  .route({
    method: 'POST',
    path: '/1/security/sources/append',
    tags: ['search'],
    summary: 'Add a source',
    description: 'Adds a source to the list of allowed sources.',
  })
  .input(SourceSchema)
  .output(
    v.pipe(
      v.strictObject({ createdAt: CreatedAtSchema }),
      v.description('Response and creation timestamp.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete1SecuritySourcesSource = os
  .route({
    method: 'DELETE',
    path: '/1/security/sources/{source}',
    tags: ['search'],
    summary: 'Delete a source',
    description: 'Deletes a source from the list of allowed sources.',
  })
  .input(v.object({ source: v.pipe(v.string(), v.metadata({ examples: ['10.0.0.1/32'] })) }))
  .output(v.strictObject({ deletedAt: DeletedAtSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1Logs = os
  .route({
    method: 'GET',
    path: '/1/logs',
    tags: ['search'],
    summary: 'Retrieve log entries',
    description:
      "The request must be authenticated by an API key with the [`logs` ACL](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n\n- Logs are held for the last seven days.\n- Up to 1,000 API requests per server are logged.\n- This request counts towards your [operations quota](https://support.algolia.com/hc/articles/17245378392977-How-does-Algolia-count-records-and-operations) but doesn't appear in the logs itself.\n",
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(1000),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      indexName: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1TaskTaskID = os
  .route({
    method: 'GET',
    path: '/1/task/{taskID}',
    tags: ['search'],
    summary: 'Check application task status',
    description: 'Checks the status of a given application task.\n',
  })
  .input(
    v.object({
      taskID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1506303845001] }),
      ),
    }),
  )
  .output(GetTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1IndexesIndexNameTaskTaskID = os
  .route({
    method: 'GET',
    path: '/1/indexes/{indexName}/task/{taskID}',
    tags: ['search'],
    summary: 'Check task status',
    description:
      "Checks the status of a given task.\n\nIndexing tasks are asynchronous.\nWhen you add, update, or delete records or indices,\na task is created on a queue and completed depending on the load on the server.\n\nThe indexing tasks' responses include a task ID that you can use to check the status.\n",
  })
  .input(
    v.object({
      indexName: v.pipe(v.string(), v.metadata({ examples: ['ALGOLIA_INDEX_NAME'] })),
      taskID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1506303845001] }),
      ),
    }),
  )
  .output(GetTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post1IndexesIndexNameOperation = os
  .route({
    method: 'POST',
    path: '/1/indexes/{indexName}/operation',
    tags: ['search'],
    summary: 'Copy or move an index',
    description:
      "Copies or moves (renames) an index within the same Algolia application.\n\nNotes:\n- Existing destination indices are overwritten, except for their analytics data.\n- If the destination index doesn't exist yet, it's created.\n- This operation is resource-intensive.\n\n**Copy**\n\n- If the source index doesn't exist, copying creates a new index with 0 records and default settings.\n- You can't copy the `enableReRanking`, `mode`, and `replicas` settings.\n- You can't copy to a destination index that already has replicas.\n- Be aware of the [size limits](https://www.algolia.com/doc/guides/scaling/algolia-service-limits/#application-record-and-index-limits).\n- For more information, see [Copy indices](https://www.algolia.com/doc/guides/sending-and-managing-data/manage-indices-and-apps/manage-indices/how-to/copy-indices).\n\n**Move**\n\n- If the source index doesn't exist, moving is ignored without returning an error.\n- When moving an index, the analytics data keeps its original name, and a new set of analytics data is started for the new name.\n  To access the original analytics in the dashboard, create an index with the original name.\n- If the destination index has replicas, moving will overwrite the existing index and copy the data to the replica indices.\n- For more information, see [Move indices](https://www.algolia.com/doc/guides/sending-and-managing-data/manage-indices-and-apps/manage-indices/how-to/move-indices).\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get1Indexes = os
  .route({
    method: 'GET',
    path: '/1/indexes',
    tags: ['search'],
    summary: 'List indices',
    description:
      'Lists all indices in the current Algolia application.\n\nThe request follows any index restrictions of the API key you use to make the request.\n',
  })
  .input(
    v.object({
      page: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
          null,
        ),
      ),
      hitsPerPage: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(ListIndicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
