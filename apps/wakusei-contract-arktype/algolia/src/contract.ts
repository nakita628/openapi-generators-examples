import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AclSchema,
  ActionSchema,
  AddApiKeyResponseSchema,
  AnchoringSchema,
  ApiKeyOperationSchema,
  ApiKeySchema,
  AroundLatLngSchema,
  AroundRadiusSchema,
  BatchResponseSchema,
  BrowseParamsObjectSchema,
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
  ReplaceAllObjectsResponseSchema,
  ReplaceAllObjectsWithTransformationResponseSchema,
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
  SecuredApiKeyRestrictionsSchema,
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
  WatchResponseSchema,
} from './components'

export const contract = {
  getPath: oc
    .route({
      method: 'GET',
      path: '/{path}',
      tags: ['search'],
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
    })
    .input(type({ path: type('string'), 'parameters?': type('unknown') }))
    .output(type({})),
  postPath: oc
    .route({
      method: 'POST',
      path: '/{path}',
      tags: ['search'],
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
    })
    .input(type({ path: type('string'), 'parameters?': type('unknown') }))
    .output(type({})),
  putPath: oc
    .route({
      method: 'PUT',
      path: '/{path}',
      tags: ['search'],
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
    })
    .input(type({ path: type('string'), 'parameters?': type('unknown') }))
    .output(type({})),
  deletePath: oc
    .route({
      method: 'DELETE',
      path: '/{path}',
      tags: ['search'],
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
    })
    .input(type({ path: type('string'), 'parameters?': type('unknown') }))
    .output(type({})),
  post1IndexesIndexNameQuery: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/query',
      tags: ['search'],
      summary: 'Search an index',
      description:
        'Searches a single index and returns matching search results as hits.\n\nThis method lets you retrieve up to 1,000 hits.\nIf you need more, use the [`browse` operation](https://www.algolia.com/doc/rest-api/search/browse) or increase the `paginatedLimitedTo` index setting.\n',
    })
    .input(type({ indexName: type('string') }))
    .output(SearchResponseSchema),
  post1IndexesQueries: oc
    .route({
      method: 'POST',
      path: '/1/indexes/*/queries',
      tags: ['search'],
      summary: 'Search multiple queries',
      description:
        'Runs multiple search queries against one or more indices in a single API request.\n\nUse cases include:\n\n- Searching different indices, such as products and marketing content.\n- Run multiple queries on the same index with different parameters or filters.\n\nIf you know the expected result type, use the `searchForHits` or `searchForFacets` helper to simplify the response format.\n',
    })
    .input(
      type({
        requests: type(SearchQuerySchema).array(),
        'strategy?': SearchStrategySchema,
        '+': 'reject',
      }),
    )
    .output(type({ results: type(SearchResultSchema).array(), '+': 'reject' })),
  post1IndexesIndexNameFacetsFacetNameQuery: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/facets/{facetName}/query',
      tags: ['search'],
      summary: 'Search for facet values',
      description:
        "Searches for values of a specified facet attribute.\n\n- By default, facet values are sorted by decreasing count.\n  You can adjust this with the `sortFacetValueBy` parameter.\n- Searching for facet values doesn't work if you have **more than 65 searchable facets and searchable attributes combined**.\n",
    })
    .input(
      type({
        indexName: type('string'),
        facetName: type('string'),
        'params?': ParamsAsStringSchema,
        'facetQuery?': FacetQuerySchema,
        'maxFacetHits?': MaxFacetHitsSchema,
      }),
    )
    .output(SearchForFacetValuesResponseSchema),
  post1IndexesIndexNameBrowse: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/browse',
      tags: ['search'],
      summary: 'Browse for records',
      description:
        "Retrieves records from an index, up to 1,000 per request.\n\nSearching returns _hits_ (records augmented with highlighting and ranking details).\nBrowsing returns matching records only.\nUse browse to export your indices.\n\n- The Analytics API doesn't collect data when using `browse`.\n- Records are ranked by attributes and custom ranking.\n- There's no ranking for typo tolerance, number of matched words, proximity, or geo distance.\n\nBrowse requests automatically apply these settings:\n\n- `advancedSyntax`: `false`\n- `attributesToHighlight`: `[]`\n- `attributesToSnippet`: `[]`\n- `distinct`: `false`\n- `enablePersonalization`: `false`\n- `enableRules`: `false`\n- `facets`: `[]`\n- `getRankingInfo`: `false`\n- `ignorePlurals`: `false`\n- `optionalFilters`: `[]`\n- `typoTolerance`: `true` or `false` (`min` and `strict` evaluate to `true`)\n\nIf you send these parameters with your browse requests, they're ignored.\n",
    })
    .input(type({ indexName: type('string') }))
    .output(BrowseResponseSchema),
  post1IndexesIndexName: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}',
      tags: ['search'],
      summary: 'Add a new record (with auto-generated object ID)',
      description:
        "Adds a record to an index or replaces it.\n\n- If the record doesn't have an object ID, a new record with an auto-generated object ID is added to your index.\n- If a record with the specified object ID exists, the existing record is replaced.\n- If a record with the specified object ID doesn't exist, a new record is added to your index.\n- If you add a record to an index that doesn't exist yet, a new index is created.\n\nTo update _some_ attributes of a record, use the [`partial` operation](https://www.algolia.com/doc/rest-api/search/partial-update-object).\nTo add, update, or replace multiple records, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
      successStatus: 201,
    })
    .input(type({ indexName: type('string') }))
    .output(
      type({
        createdAt: CreatedAtSchema,
        taskID: TaskIDSchema,
        'objectID?': ObjectIDSchema,
        '+': 'reject',
      }),
    ),
  delete1IndexesIndexName: oc
    .route({
      method: 'DELETE',
      path: '/1/indexes/{indexName}',
      tags: ['search'],
      summary: 'Delete an index',
      description:
        "Deletes an index and all its settings.\n\n- Deleting an index doesn't delete its analytics data.\n- If you try to delete a non-existing index, the operation is ignored without warning.\n- If the index you want to delete has replica indices, the replicas become independent indices.\n- If the index you want to delete is a replica index, you must first unlink it from its primary index before you can delete it.\n  For more information, see [Delete replica indices](https://www.algolia.com/doc/guides/managing-results/refine-results/sorting/how-to/deleting-replicas).\n",
    })
    .input(type({ indexName: type('string') }))
    .output(
      type({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema, '+': 'reject' }).describe(
        'Response, taskID, and deletion timestamp.',
      ),
    ),
  get1IndexesIndexNameObjectID: oc
    .route({
      method: 'GET',
      path: '/1/indexes/{indexName}/{objectID}',
      tags: ['search'],
      summary: 'Retrieve a record',
      description:
        'Retrieves one record by its object ID.\n\nTo retrieve more than one record, use the [`objects` operation](https://www.algolia.com/doc/rest-api/search/get-objects).\n',
    })
    .input(
      type({
        indexName: type('string'),
        objectID: ObjectIDSchema,
        'attributesToRetrieve?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type({}).describe('The requested record.')),
  put1IndexesIndexNameObjectID: oc
    .route({
      method: 'PUT',
      path: '/1/indexes/{indexName}/{objectID}',
      tags: ['search'],
      summary: 'Add or replace a record',
      description:
        'If a record with the specified object ID exists, the existing record is replaced.\nOtherwise, a new record is added to the index.\n\nIf you want to use auto-generated object IDs, use the [`saveObject` operation](https://www.algolia.com/doc/rest-api/search/save-object).\nTo update _some_ attributes of an existing record, use the [`partial` operation](https://www.algolia.com/doc/rest-api/search/partial-update-object) instead.\nTo add, update, or replace multiple records, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\n',
    })
    .input(type({ indexName: type('string'), objectID: ObjectIDSchema }))
    .output(
      type({
        'taskID?': TaskIDSchema,
        'updatedAt?': UpdatedAtSchema,
        'objectID?': ObjectIDSchema,
        '+': 'reject',
      }).describe('Response, taskID, unique object identifier, and an update timestamp.'),
    ),
  delete1IndexesIndexNameObjectID: oc
    .route({
      method: 'DELETE',
      path: '/1/indexes/{indexName}/{objectID}',
      tags: ['search'],
      summary: 'Delete a record',
      description:
        'Deletes a record by its object ID.\n\nTo delete more than one record, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\nTo delete records matching a query, use the [`deleteBy` operation](https://www.algolia.com/doc/rest-api/search/delete-by).\n',
    })
    .input(type({ indexName: type('string'), objectID: ObjectIDSchema }))
    .output(
      type({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema, '+': 'reject' }).describe(
        'Response, taskID, and deletion timestamp.',
      ),
    ),
  post1IndexesIndexNameDeleteByQuery: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/deleteByQuery',
      tags: ['search'],
      summary: 'Delete records matching a filter',
      description:
        "This operation doesn't accept empty filters.\n\nThis operation is resource-intensive.\nUse it only if you can't get the object IDs of the records you want to delete.\nIt's more efficient to get a list of object IDs with the [`browse` operation](https://www.algolia.com/doc/rest-api/search/browse),\nand then delete the records using the [`batch` operation](https://www.algolia.com/doc/rest-api/search/batch).\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
    })
    .input(
      type({
        indexName: type('string'),
        'facetFilters?': FacetFiltersSchema,
        'filters?': FiltersSchema,
        'numericFilters?': NumericFiltersSchema,
        'tagFilters?': TagFiltersSchema,
        'aroundLatLng?': AroundLatLngSchema,
        'aroundRadius?': AroundRadiusSchema,
        'insideBoundingBox?': InsideBoundingBoxSchema,
        'insidePolygon?': InsidePolygonSchema,
      }),
    )
    .output(UpdatedAtResponseSchema),
  post1IndexesIndexNameClear: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/clear',
      tags: ['search'],
      summary: 'Delete all records from an index',
      description:
        'Deletes only the records from an index while keeping settings, synonyms, and rules.\nThis operation is resource-intensive and subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n',
    })
    .input(type({ indexName: type('string') }))
    .output(UpdatedAtResponseSchema),
  post1IndexesIndexNameObjectIDPartial: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/{objectID}/partial',
      tags: ['search'],
      summary: 'Add or update attributes',
      description:
        "Adds new attributes to a record, or updates existing ones.\n\n- If a record with the specified object ID doesn't exist,\n  a new record is added to the index **if** `createIfNotExists` is true.\n- If the index doesn't exist yet, this method creates a new index.\n- Use first-level attributes only. Nested attributes aren't supported.\n  If you specify a nested attribute, this operation replaces its first-level ancestor.\n\nTo update attributes without replacing the full record, use these built-in operations.\nThese operations are useful when the initial data isn't available.\n\n- `Increment`: increment a numeric attribute.\n- `Decrement`: decrement a numeric attribute.\n- `Add`: append a number or string element to an array attribute.\n- `Remove`: remove all matching number or string elements from an array attribute made of numbers or strings.\n- `AddUnique`: add a number or string element to an array attribute made of numbers or strings only if it's not already present.\n- `IncrementFrom`: increment a numeric integer attribute only if the provided value matches the current value. Otherwise, the update is ignored.\n  Example: If you pass an `IncrementFrom` value of 2 for the `version` attribute but the current value is 1, the API ignores the update.\n  If the object doesn't exist, the API only creates it if you pass an `IncrementFrom` value of 0.\n- `IncrementSet`: increment a numeric integer attribute only if the provided value is greater than the current value. Otherwise, the update is ignored.\n  Example: If you pass an `IncrementSet` value of 2 for the `version` attribute and the current value is 1, the API updates the object.\n  If the object doesn't exist yet, the API only creates it if you pass an `IncrementSet` value greater than 0.\n\nSpecify an operation by providing an object with the attribute to update as the key and its value as an object with these properties:\n\n- `_operation`: the operation to apply on the attribute.\n- `value`: the right-hand side argument to the operation, for example, increment or decrement step, or a value to add or remove.\n\nWhen updating multiple attributes or using multiple operations targeting the same record, use a single partial update for faster processing.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
    })
    .input(
      type({
        indexName: type('string'),
        objectID: ObjectIDSchema,
        'createIfNotExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'taskID?': TaskIDSchema,
        'updatedAt?': UpdatedAtSchema,
        'objectID?': ObjectIDSchema,
        '+': 'reject',
      }).describe('Response, taskID, unique object identifier, and an update timestamp.'),
    ),
  post1IndexesIndexNameBatch: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/batch',
      tags: ['search'],
      summary: 'Batch indexing operations on one index',
      description:
        "Adds, updates, or deletes records in one index with a single API request.\n\nBatching index updates reduces latency and increases data integrity.\n\n- Actions are applied in the order they're specified.\n- Actions are equivalent to the individual API requests of the same name.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
    })
    .input(
      type({
        indexName: type('string'),
        requests: type(
          type({
            action: ActionSchema,
            body: type({}).describe('Operation arguments (varies with specified `action`).'),
            '+': 'reject',
          }),
        ).array(),
      }),
    )
    .output(BatchResponseSchema),
  post1IndexesBatch: oc
    .route({
      method: 'POST',
      path: '/1/indexes/*/batch',
      tags: ['search'],
      summary: 'Batch indexing operations on multiple indices',
      description:
        'Adds, updates, or deletes records in multiple indices with a single API request.\n\n- Actions are applied in the order they are specified.\n- Actions are equivalent to the individual API requests of the same name.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n',
    })
    .input(
      type({
        requests: type(
          type({
            action: ActionSchema,
            'body?': type({}).describe('Operation arguments (varies with specified `action`).'),
            indexName: IndexNameSchema,
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }).describe('Batch parameters.'),
    )
    .output(
      type({
        taskID: type({ '[string]': TaskIDSchema }).describe('Task IDs. One for each index.'),
        objectIDs: ObjectIDsSchema,
        '+': 'reject',
      }),
    ),
  post1IndexesObjects: oc
    .route({
      method: 'POST',
      path: '/1/indexes/*/objects',
      tags: ['search'],
      summary: 'Retrieve records',
      description:
        'Retrieves one or more records, potentially from different indices.\n\nRecords are returned in the same order as the requests.\n',
    })
    .input(
      type({
        requests: type(
          type({
            'attributesToRetrieve?': type('string[]').describe(
              'Attributes to retrieve.\nIf not specified, all retrievable attributes are returned.\n',
            ),
            objectID: type('string').describe('Object ID for the record to retrieve.'),
            indexName: type('string').describe('Index from which to retrieve the records.'),
            '+': 'reject',
          }).describe('Request body for retrieving records.'),
        ).array(),
        '+': 'reject',
      }).describe('Request parameters.'),
    )
    .output(
      type({
        'message?': type('string').describe('An optional status message.'),
        results: type(
          type(type({}))
            .or('null')
            .describe(
              "Retrieved record.\n\n`null` if the requested `objectID` doesn't exist in the index.\n",
            ),
        )
          .array()
          .describe('Retrieved records.'),
        '+': 'reject',
      }),
    ),
  get1IndexesIndexNameSettings: oc
    .route({
      method: 'GET',
      path: '/1/indexes/{indexName}/settings',
      tags: ['search'],
      summary: 'Retrieve index settings',
      description: 'Retrieves an object with non-null index settings.',
    })
    .input(
      type({
        indexName: type('string'),
        'getVersion?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SettingsResponseSchema),
  put1IndexesIndexNameSettings: oc
    .route({
      method: 'PUT',
      path: '/1/indexes/{indexName}/settings',
      tags: ['search'],
      summary: 'Update index settings',
      description:
        "Update the specified index settings.\n\nIndex settings that you don't specify are left unchanged.\nSpecify `null` to reset a setting to its default value.\n\nFor best performance, update the index settings before you add new records to your index.\n",
    })
    .input(
      type({
        indexName: type('string'),
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(UpdatedAtResponseSchema),
  get1IndexesIndexNameSynonymsObjectID: oc
    .route({
      method: 'GET',
      path: '/1/indexes/{indexName}/synonyms/{objectID}',
      tags: ['search'],
      summary: 'Retrieve a synonym',
      description:
        'Retrieves a synonym by its ID.\nTo find the object IDs for your synonyms,\nuse the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-synonyms).\n',
    })
    .input(type({ indexName: type('string'), objectID: type('string') }))
    .output(SynonymHitSchema),
  put1IndexesIndexNameSynonymsObjectID: oc
    .route({
      method: 'PUT',
      path: '/1/indexes/{indexName}/synonyms/{objectID}',
      tags: ['search'],
      summary: 'Create or replace a synonym',
      description:
        "If a synonym with the specified object ID doesn't exist, Algolia adds a new one.\nOtherwise, the existing synonym is replaced.\nTo add multiple synonyms in a single API request, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/save-synonyms).\n",
    })
    .input(
      type({
        indexName: type('string'),
        objectID: type('string'),
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        type: SynonymTypeSchema,
        'synonyms?': type('string[]').describe('Words or phrases considered equivalent.'),
        'input?': type('string').describe(
          'Word or phrase to appear in query strings (for [`onewaysynonym`s](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/one-way-synonyms)).',
        ),
        'word?': type('string').describe(
          'Word or phrase to appear in query strings (for [`altcorrection1` and `altcorrection2`](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-alternative-corrections)).',
        ),
        'corrections?': type('string[]').describe('Words to be matched in records.'),
        'placeholder?': type('string').describe(
          '[Placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders) to be put inside records.\n',
        ),
        'replacements?': type('string[]').describe(
          'Query words that will match the [placeholder token](https://www.algolia.com/doc/guides/managing-results/optimize-search-results/adding-synonyms/in-depth/synonyms-placeholders).',
        ),
      }),
    )
    .output(
      type({ taskID: TaskIDSchema, updatedAt: UpdatedAtSchema, id: IdSchema, '+': 'reject' }),
    ),
  delete1IndexesIndexNameSynonymsObjectID: oc
    .route({
      method: 'DELETE',
      path: '/1/indexes/{indexName}/synonyms/{objectID}',
      tags: ['search'],
      summary: 'Delete a synonym',
      description:
        'Deletes a synonym by its ID.\nTo find the object IDs of your synonyms, use the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-synonyms).\n',
    })
    .input(
      type({
        indexName: type('string'),
        objectID: type('string'),
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({ taskID: TaskIDSchema, deletedAt: DeletedAtSchema, '+': 'reject' }).describe(
        'Response, taskID, and deletion timestamp.',
      ),
    ),
  post1IndexesIndexNameSynonymsBatch: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/synonyms/batch',
      tags: ['search'],
      summary: 'Create or replace synonyms',
      description:
        "If a synonym with the `objectID` doesn't exist, Algolia adds a new one.\nOtherwise, existing synonyms are replaced.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
    })
    .input(
      type({
        indexName: type('string'),
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'replaceExistingSynonyms?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(UpdatedAtResponseSchema),
  post1IndexesIndexNameSynonymsClear: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/synonyms/clear',
      tags: ['search'],
      summary: 'Delete all synonyms',
      description: 'Deletes all synonyms from the index.',
    })
    .input(
      type({
        indexName: type('string'),
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(UpdatedAtResponseSchema),
  post1IndexesIndexNameSynonymsSearch: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/synonyms/search',
      tags: ['search'],
      summary: 'Search for synonyms',
      description: 'Searches for synonyms in your index.',
    })
    .input(
      type({
        indexName: type('string'),
        'query?': QuerySchema,
        'type?': SynonymTypeSchema,
        'page?': PageSchema,
        'hitsPerPage?': HitsPerPageSchema,
      }),
    )
    .output(SearchSynonymsResponseSchema),
  get1Keys: oc
    .route({
      method: 'GET',
      path: '/1/keys',
      tags: ['search'],
      summary: 'List API keys',
      description:
        'Lists all API keys associated with your Algolia application, including their permissions and restrictions.',
    })
    .output(
      type({ keys: type(GetApiKeyResponseSchema).array().describe('API keys.'), '+': 'reject' }),
    ),
  post1Keys: oc
    .route({
      method: 'POST',
      path: '/1/keys',
      tags: ['search'],
      summary: 'Create an API key',
      description: 'Creates a new API key with specific permissions and restrictions.',
    })
    .input(ApiKeySchema)
    .output(AddApiKeyResponseSchema),
  get1KeysKey: oc
    .route({
      method: 'GET',
      path: '/1/keys/{key}',
      tags: ['search'],
      summary: 'Retrieve API key permissions',
      description:
        "Gets the permissions and restrictions of an API key.\n\nWhen authenticating with the admin API key, you can request information for any of your application's keys.\nWhen authenticating with other API keys, you can only retrieve information for that key,\nwith the description replaced by `<redacted>`.\n",
    })
    .input(type({ key: type('string') }))
    .output(GetApiKeyResponseSchema),
  put1KeysKey: oc
    .route({
      method: 'PUT',
      path: '/1/keys/{key}',
      tags: ['search'],
      summary: 'Update an API key',
      description:
        'Replaces the permissions of an existing API key.\n\nAny unspecified attribute resets that attribute to its default value.\n',
    })
    .input(
      type({
        key: type('string'),
        acl: type(AclSchema)
          .array()
          .describe(
            "Permissions that determine the type of API requests this key can make.\nThe required ACL is listed in each endpoint's reference.\nFor more information, see [access control list](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n",
          ),
        'description?': type('string').describe(
          'Description of an API key to help you identify this API key.',
        ),
        'indexes?': type('string[]').describe(
          'Index names or patterns that this API key can access.\nBy default, an API key can access all indices in the same application.\n\nYou can use leading and trailing wildcard characters (`*`):\n\n- `dev_*` matches all indices starting with "dev_".\n- `*_dev` matches all indices ending with "_dev".\n- `*_products_*` matches all indices containing "_products_".\n',
        ),
        'maxHitsPerQuery?': type('number.integer').describe(
          'Maximum number of hits this API key can retrieve per page.\n\nIf you set this to 0, the maximum allowed value (1,000) applies.\nIf you also set `hitsPerPage` on the index, the engine uses the lower of the two values.\n',
        ),
        'maxQueriesPerIPPerHour?': type('number.integer').describe(
          "Maximum number of API requests allowed per IP address or [user token](https://www.algolia.com/doc/guides/sending-events/concepts/usertoken) per hour.\n\nIf this limit is reached, the API returns an error with status code `429`.\nBy default, there's no limit.\n",
        ),
        'queryParameters?': type('string').describe(
          'Query parameters to add when making API requests with this API key.\n\nTo restrict this API key to specific IP addresses, add the `restrictSources` parameter.\nYou can only add a single source, but you can provide a range of IP addresses.\n\nCreating an API key fails if the request is made from an IP address outside the restricted range.\n',
        ),
        'referers?': type('string[]').describe(
          'Allowed HTTP referrers for this API key.\n\nBy default, all referrers are allowed.\nYou can use leading and trailing wildcard characters (`*`):\n\n- `https://algolia.com/*` allows all referrers starting with "https://algolia.com/".\n- `*.algolia.com` allows all referrers ending with ".algolia.com".\n- `*algolia.com*` allows all referrers in the domain "algolia.com".\n\nLike all HTTP headers, referrers can be spoofed. Don\'t rely on them to secure your data.\nFor more information, see [HTTP referrer restrictions](https://www.algolia.com/doc/guides/security/security-best-practices/#http-referrer-restrictions).\n',
        ),
        'validity?': type('number.integer').describe(
          "Duration (in seconds) after which the API key expires.\nBy default, API keys don't expire.\n",
        ),
      }),
    )
    .output(type({ key: KeyStringSchema, updatedAt: UpdatedAtSchema, '+': 'reject' })),
  delete1KeysKey: oc
    .route({
      method: 'DELETE',
      path: '/1/keys/{key}',
      tags: ['search'],
      summary: 'Delete an API key',
      description: 'Deletes the API key.',
    })
    .input(type({ key: type('string') }))
    .output(type({ deletedAt: DeletedAtSchema, '+': 'reject' })),
  post1KeysKeyRestore: oc
    .route({
      method: 'POST',
      path: '/1/keys/{key}/restore',
      tags: ['search'],
      summary: 'Restore an API key',
      description:
        "Restores a deleted API key.\n\nRestoring resets the `validity` attribute to `0`.\n\nAlgolia stores up to 1,000 API keys per application.\nIf you create more, the oldest API keys are deleted and can't be restored.\n",
    })
    .input(type({ key: type('string') }))
    .output(AddApiKeyResponseSchema),
  get1IndexesIndexNameRulesObjectID: oc
    .route({
      method: 'GET',
      path: '/1/indexes/{indexName}/rules/{objectID}',
      tags: ['search'],
      summary: 'Retrieve a rule',
      description:
        'Retrieves a rule by its ID.\nTo find the object ID of rules, use the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-rules).\n',
    })
    .input(type({ indexName: type('string'), objectID: RuleIDSchema }))
    .output(RuleSchema),
  put1IndexesIndexNameRulesObjectID: oc
    .route({
      method: 'PUT',
      path: '/1/indexes/{indexName}/rules/{objectID}',
      tags: ['search'],
      summary: 'Create or replace a rule',
      description:
        "If a rule with the specified object ID doesn't exist, it's created.\nOtherwise, the existing rule is replaced.\n\nTo create or update more than one rule, use the [`batch` operation](https://www.algolia.com/doc/rest-api/search/save-rules).\n",
    })
    .input(
      type({
        indexName: type('string'),
        objectID: RuleIDSchema,
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'conditions?': type(type(ConditionSchema).array())
          .and(type('0 <= unknown[] <= 25'))
          .describe(
            "Conditions that trigger a rule.\n\nSome consequences require specific conditions or don't require any condition.\nFor more information, see [Conditions](https://www.algolia.com/doc/guides/managing-results/rules/rules-overview/#conditions).\n",
          ),
        consequence: ConsequenceSchema,
        'description?': type('string').describe(
          "Description of the rule's purpose to help you distinguish between different rules.",
        ),
        'enabled?': type('boolean').describe('Whether the rule is active.'),
        'validity?': type(TimeRangeSchema)
          .array()
          .describe('Time periods when the rule is active.'),
        'tags?': type('string[]'),
        'scope?': type('string'),
        'condition?': ConditionSchema,
      }),
    )
    .output(UpdatedAtResponseSchema),
  delete1IndexesIndexNameRulesObjectID: oc
    .route({
      method: 'DELETE',
      path: '/1/indexes/{indexName}/rules/{objectID}',
      tags: ['search'],
      summary: 'Delete a rule',
      description:
        'Deletes a rule by its ID.\nTo find the object ID for rules,\nuse the [`search` operation](https://www.algolia.com/doc/rest-api/search/search-rules).\n',
    })
    .input(
      type({
        indexName: type('string'),
        objectID: RuleIDSchema,
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(UpdatedAtResponseSchema),
  post1IndexesIndexNameRulesBatch: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/rules/batch',
      tags: ['search'],
      summary: 'Create or update rules',
      description:
        "Create or update multiple rules.\n\nIf a rule with the specified object ID doesn't exist, Algolia creates a new one.\nOtherwise, existing rules are replaced.\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
    })
    .input(
      type({
        indexName: type('string'),
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clearExistingRules?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(UpdatedAtResponseSchema),
  post1IndexesIndexNameRulesClear: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/rules/clear',
      tags: ['search'],
      summary: 'Delete all rules',
      description: 'Deletes all rules from the index.',
    })
    .input(
      type({
        indexName: type('string'),
        'forwardToReplicas?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(UpdatedAtResponseSchema),
  post1IndexesIndexNameRulesSearch: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/rules/search',
      tags: ['search'],
      summary: 'Search for rules',
      description: 'Searches for rules in your index.',
    })
    .input(
      type({
        indexName: type('string'),
        'query?': ParametersQuerySchema,
        'anchoring?': AnchoringSchema,
        'context?': type('string').describe(
          'Only return rules that match the context (exact match).',
        ),
        'page?': ParametersPageSchema,
        'hitsPerPage?': ParametersHitsPerPageSchema,
        'enabled?': type(
          type('boolean').describe(
            'If `true`, return only enabled rules.\nIf `false`, return only inactive rules.\nBy default, _all_ rules are returned.\n',
          ),
        ).or('null'),
      }),
    )
    .output(
      type({
        hits: type(RuleSchema).array().describe('Rules that matched the search criteria.'),
        nbHits: type('number.integer').describe(
          'Number of rules that matched the search criteria.',
        ),
        page: type('number.integer').describe('Current page.'),
        nbPages: type('number.integer').describe('Number of pages.'),
        '+': 'reject',
      }),
    ),
  post1DictionariesDictionaryNameBatch: oc
    .route({
      method: 'POST',
      path: '/1/dictionaries/{dictionaryName}/batch',
      tags: ['search'],
      summary: 'Add or delete dictionary entries',
      description:
        'Adds or deletes multiple entries from your plurals, segmentation, or stop word dictionaries.',
    })
    .input(
      type({
        dictionaryName: DictionaryTypeSchema,
        'clearExistingDictionaryEntries?': type('boolean').describe(
          'Whether to replace all custom entries in the dictionary with the ones sent with this request.',
        ),
        requests: type(
          type({ action: DictionaryActionSchema, body: DictionaryEntrySchema, '+': 'reject' }),
        )
          .array()
          .describe('List of additions and deletions to your dictionaries.'),
      }),
    )
    .output(UpdatedAtResponseSchema),
  post1DictionariesDictionaryNameSearch: oc
    .route({
      method: 'POST',
      path: '/1/dictionaries/{dictionaryName}/search',
      tags: ['search'],
      summary: 'Search dictionary entries',
      description: 'Searches for standard and custom dictionary entries.',
    })
    .input(
      type({
        dictionaryName: DictionaryTypeSchema,
        query: QuerySchema,
        'page?': PageSchema,
        'hitsPerPage?': HitsPerPageSchema,
        'language?': SupportedLanguageSchema,
      }),
    )
    .output(SearchDictionaryEntriesResponseSchema),
  get1DictionariesSettings: oc
    .route({
      method: 'GET',
      path: '/1/dictionaries/*/settings',
      tags: ['search'],
      summary: 'Retrieve dictionary settings',
      description: 'Retrieves the languages for which standard dictionary entries are turned off.',
    })
    .output(type({ disableStandardEntries: StandardEntriesSchema, '+': 'reject' })),
  put1DictionariesSettings: oc
    .route({
      method: 'PUT',
      path: '/1/dictionaries/*/settings',
      tags: ['search'],
      summary: 'Update dictionary settings',
      description: 'Turns standard stop word dictionary entries on or off for a given language.',
    })
    .input(
      type({ disableStandardEntries: StandardEntriesSchema, '+': 'reject' }).describe(
        'Turn on or off the built-in Algolia stop words for a specific language.\n',
      ),
    )
    .output(UpdatedAtResponseSchema),
  get1DictionariesLanguages: oc
    .route({
      method: 'GET',
      path: '/1/dictionaries/*/languages',
      tags: ['search'],
      summary: 'List available languages',
      description:
        'Lists supported languages with their supported dictionary types and number of custom entries.\n',
    })
    .output(type({ '[string]': LanguagesSchema })),
  get1ClustersMapping: oc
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
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
        'hitsPerPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({ userIDs: type(UserIdSchema).array().describe('User IDs.') }).describe('User ID data.'),
    ),
  post1ClustersMapping: oc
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
      type({ cluster: ClusterNameSchema, '+': 'reject' }).describe('Assign userID parameters.'),
    )
    .output(
      type({ createdAt: CreatedAtSchema, '+': 'reject' }).describe(
        'Response and creation timestamp.',
      ),
    ),
  post1ClustersMappingBatch: oc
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
      type({
        cluster: ClusterNameSchema,
        users: type('string[]').describe('User IDs to assign.'),
        '+': 'reject',
      }).describe('Assign userID parameters.'),
    )
    .output(
      type({ createdAt: CreatedAtSchema, '+': 'reject' }).describe(
        'Response and creation timestamp.',
      ),
    ),
  get1ClustersMappingTop: oc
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
      type({
        topUsers: type(type({ '[string]': type(UserIdSchema).array() }))
          .array()
          .describe(
            'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
          ),
      }).describe('User IDs and clusters.'),
    ),
  get1ClustersMappingUserID: oc
    .route({
      method: 'GET',
      path: '/1/clusters/mapping/{userID}',
      tags: ['search'],
      summary: 'Retrieve user ID',
      description:
        "Returns the user ID data stored in the mapping.\n\nSince it can take a few seconds to get the data from the different clusters,\nthe response isn't real-time.\n",
      deprecated: true,
    })
    .input(type({ userID: UserIDSchema }))
    .output(UserIdSchema),
  delete1ClustersMappingUserID: oc
    .route({
      method: 'DELETE',
      path: '/1/clusters/mapping/{userID}',
      tags: ['search'],
      summary: 'Delete user ID',
      description: 'Deletes a user ID and its associated data from the clusters.',
      deprecated: true,
    })
    .input(type({ userID: UserIDSchema }))
    .output(type({ deletedAt: DeletedAtSchema, '+': 'reject' })),
  get1Clusters: oc
    .route({
      method: 'GET',
      path: '/1/clusters',
      tags: ['search'],
      summary: 'List clusters',
      description: 'Lists the available clusters in a multi-cluster setup.',
      deprecated: true,
    })
    .output(
      type({
        topUsers: type(ClusterNameSchema)
          .array()
          .describe(
            'Key-value pairs with cluster names as keys and lists of users with the highest number of records per cluster as values.',
          ),
      }).describe('Clusters.'),
    ),
  post1ClustersMappingSearch: oc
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
      type({
        query: 'string',
        'clusterName?': ClusterNameSchema,
        'page?': PageSchema,
        'hitsPerPage?': HitsPerPageSchema,
        '+': 'reject',
      }).describe('OK'),
    )
    .output(
      type({
        hits: type(
          type({
            userID: UserIDSchema,
            clusterName: ClusterNameSchema,
            nbRecords: NbRecordsSchema,
            dataSize: DataSizeSchema,
            objectID: type('string').describe('userID of the requested user. Same as userID.'),
            _highlightResult: type({
              userID: HighlightResultSchema,
              clusterName: HighlightResultSchema,
            }),
          }),
        )
          .array()
          .describe('User objects that match the query.'),
        nbHits: NbHitsSchema,
        page: PageSchema,
        hitsPerPage: ParametersHitsPerPageSchema,
        updatedAt: UpdatedAtSchema,
      }).describe('userIDs data.'),
    ),
  get1ClustersMappingPending: oc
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
      type({
        'getClusters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        pending: type('boolean').describe(
          'Whether there are clusters undergoing migration, creation, or deletion.',
        ),
        'clusters?': type({ '[string]': 'string[]' }).describe(
          'Cluster pending mapping state: migrating, creating, deleting.\n',
        ),
        '+': 'reject',
      }),
    ),
  get1SecuritySources: oc
    .route({
      method: 'GET',
      path: '/1/security/sources',
      tags: ['search'],
      summary: 'List allowed sources',
      description: 'Retrieves all allowed IP addresses with access to your application.',
    })
    .output(SourcesSchema),
  put1SecuritySources: oc
    .route({
      method: 'PUT',
      path: '/1/security/sources',
      tags: ['search'],
      summary: 'Replace allowed sources',
      description: 'Replaces the list of allowed sources.',
    })
    .input(SourcesSchema)
    .output(type({ updatedAt: UpdatedAtSchema, '+': 'reject' })),
  post1SecuritySourcesAppend: oc
    .route({
      method: 'POST',
      path: '/1/security/sources/append',
      tags: ['search'],
      summary: 'Add a source',
      description: 'Adds a source to the list of allowed sources.',
    })
    .input(SourceSchema)
    .output(
      type({ createdAt: CreatedAtSchema, '+': 'reject' }).describe(
        'Response and creation timestamp.',
      ),
    ),
  delete1SecuritySourcesSource: oc
    .route({
      method: 'DELETE',
      path: '/1/security/sources/{source}',
      tags: ['search'],
      summary: 'Delete a source',
      description: 'Deletes a source from the list of allowed sources.',
    })
    .input(type({ source: type('string') }))
    .output(type({ deletedAt: DeletedAtSchema, '+': 'reject' })),
  get1Logs: oc
    .route({
      method: 'GET',
      path: '/1/logs',
      tags: ['search'],
      summary: 'Retrieve log entries',
      description:
        "The request must be authenticated by an API key with the [`logs` ACL](https://www.algolia.com/doc/guides/security/api-keys/#access-control-list-acl).\n\n- Logs are held for the last seven days.\n- Up to 1,000 API requests per server are logged.\n- This request counts towards your [operations quota](https://support.algolia.com/hc/articles/17245378392977-How-does-Algolia-count-records-and-operations) but doesn't appear in the logs itself.\n",
    })
    .input(
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 1000'),
        'indexName?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'type?': LogTypeSchema,
      }),
    )
    .output(
      type({
        logs: type(
          type({
            'cid?': type('string').describe(
              "Correlation ID of the logged API request, also returned in that request's `Correlation-ID` response header.",
            ),
            timestamp: type('string').describe(
              'Date and time of the API request, in RFC 3339 format.',
            ),
            method: type('string').describe('HTTP method of the request.'),
            answer_code: type('string').describe('HTTP status code of the response.'),
            query_body: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Request body.'),
            answer: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              )
              .describe('Response body.'),
            url: type('string').describe('URL of the API endpoint.'),
            ip: type('string.ip.v4').describe(
              'IP address of the client that performed the request.',
            ),
            query_headers: type('string').describe('Request headers (API keys are obfuscated).'),
            sha1: type('string').describe('SHA1 signature of the log entry.'),
            'nb_api_calls?': type('string').describe('Number of API requests.'),
            processing_time_ms: type('string').describe(
              "Processing time for the query in milliseconds.\nThis doesn't include latency due to the network.\n",
            ),
            'index?': type('string').describe('Index targeted by the query.'),
            'query_params?': type('string').describe('Query parameters sent with the request.'),
            'query_nb_hits?': type('string').describe(
              'Number of search results (hits) returned for the query.',
            ),
            'inner_queries?': type(
              type({
                'index_name?': type('string').describe('Index targeted by the query.'),
                'user_token?': type('string').describe('A user identifier.'),
                'query_id?': type('string').describe('Unique query identifier.'),
              }),
            )
              .array()
              .describe('Queries performed for the given request.'),
          }),
        ).array(),
        '+': 'reject',
      }),
    ),
  get1TaskTaskID: oc
    .route({
      method: 'GET',
      path: '/1/task/{taskID}',
      tags: ['search'],
      summary: 'Check application task status',
      description: 'Checks the status of a given application task.\n',
    })
    .input(
      type({
        taskID: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetTaskResponseSchema),
  get1IndexesIndexNameTaskTaskID: oc
    .route({
      method: 'GET',
      path: '/1/indexes/{indexName}/task/{taskID}',
      tags: ['search'],
      summary: 'Check task status',
      description:
        "Checks the status of a given task.\n\nIndexing tasks are asynchronous.\nWhen you add, update, or delete records or indices,\na task is created on a queue and completed depending on the load on the server.\n\nThe indexing tasks' responses include a task ID that you can use to check the status.\n",
    })
    .input(
      type({
        indexName: type('string'),
        taskID: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetTaskResponseSchema),
  post1IndexesIndexNameOperation: oc
    .route({
      method: 'POST',
      path: '/1/indexes/{indexName}/operation',
      tags: ['search'],
      summary: 'Copy or move an index',
      description:
        "Copies or moves (renames) an index within the same Algolia application.\n\nNotes:\n- Existing destination indices are overwritten, except for their analytics data.\n- If the destination index doesn't exist yet, it's created.\n- This operation is resource-intensive.\n\n**Copy**\n\n- If the source index doesn't exist, copying creates a new index with 0 records and default settings.\n- You can't copy the `enableReRanking`, `mode`, and `replicas` settings.\n- You can't copy to a destination index that already has replicas.\n- Be aware of the [size limits](https://www.algolia.com/doc/guides/scaling/algolia-service-limits/#application-record-and-index-limits).\n- For more information, see [Copy indices](https://www.algolia.com/doc/guides/sending-and-managing-data/manage-indices-and-apps/manage-indices/how-to/copy-indices).\n\n**Move**\n\n- If the source index doesn't exist, moving is ignored without returning an error.\n- When moving an index, the analytics data keeps its original name, and a new set of analytics data is started for the new name.\n  To access the original analytics in the dashboard, create an index with the original name.\n- If the destination index has replicas, moving will overwrite the existing index and copy the data to the replica indices.\n- For more information, see [Move indices](https://www.algolia.com/doc/guides/sending-and-managing-data/manage-indices-and-apps/manage-indices/how-to/move-indices).\n\nThis operation is subject to [indexing rate limits](https://support.algolia.com/hc/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n",
    })
    .input(
      type({
        indexName: type('string'),
        operation: OperationTypeSchema,
        destination: IndexNameSchema,
        'scope?': type(ScopeTypeSchema)
          .array()
          .describe(
            '**Only for copying.**\n\nIf you specify a scope, only the selected scopes are copied. Records and the other scopes are left unchanged.\nIf you omit the `scope` parameter, everything is copied: records, settings, synonyms, and rules.\n',
          ),
      }),
    )
    .output(UpdatedAtResponseSchema),
  get1Indexes: oc
    .route({
      method: 'GET',
      path: '/1/indexes',
      tags: ['search'],
      summary: 'List indices',
      description:
        'Lists all indices in the current Algolia application.\n\nThe request follows any index restrictions of the API key you use to make the request.\n',
    })
    .input(
      type({
        'page?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          ).or('null'),
        ),
        'hitsPerPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ListIndicesResponseSchema),
  getWaitForApiKey: oc
    .route({
      method: 'GET',
      path: '/waitForApiKey',
      tags: ['search'],
      summary: 'Wait for an API key operation',
      description: 'Waits for an API key to be added, updated, or deleted.',
    })
    .input(type({ key: type('string'), operation: ApiKeyOperationSchema, 'apiKey?': ApiKeySchema }))
    .output(GetApiKeyResponseSchema),
  getWaitForTask: oc
    .route({
      method: 'GET',
      path: '/waitForTask',
      tags: ['search'],
      summary: 'Wait for operation to complete',
      description:
        'Wait for a task to complete to ensure synchronized index updates.\n\nAll Algolia write operations are asynchronous. When you make a request for a write operation, for example, to add or update records in your index, Algolia creates a task on a queue and returns a taskID. The task itself runs separately, depending on the server load.\n',
    })
    .input(
      type({
        indexName: type('string'),
        taskID: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetTaskResponseSchema),
  getWaitForAppTask: oc
    .route({
      method: 'GET',
      path: '/waitForAppTask',
      tags: ['search'],
      summary: 'Wait for application-level operation to complete',
      description: 'Wait for a application-level task to complete.',
    })
    .input(
      type({
        taskID: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(GetTaskResponseSchema),
  getBrowseObjects: oc
    .route({
      method: 'GET',
      path: '/browseObjects',
      tags: ['search'],
      summary: 'Get all records from an index',
      description:
        "You can use the browse method to get records from an index—for example, to export your index as a backup. To export all records, use an empty query.\n\nUse browse instead of search when exporting records from your index, when ranking, or analytics, isn't important. The Analytics API doesn't collect data when using browse.\n\nDon't use this method for building a search UI. Use search instead.\n",
      successStatus: 204,
      successDescription: 'No content.',
    })
    .input(type({ indexName: type('string'), browseParams: BrowseParamsObjectSchema })),
  getGenerateSecuredApiKey: oc
    .route({
      method: 'GET',
      path: '/generateSecuredApiKey',
      tags: ['search'],
      summary: 'Create secured API keys',
      description:
        "Generates a secured API key without any requests to Algolia's servers.\n\nSecured API keys are API keys that you generate on your server without any API request to Algolia.\nUse secured API keys when you can't update client-side code, such as in mobile apps,\nor when you need to restrict access to part of an index for each user.\n\nWhen users start searching, your app requests a short-lived secured API key from your server instead of using the Search API key.\nYour server uses this method to generate the secured API key with restrictions such as filters, index access restrictions,\nor expiration times, and returns it to your app. The API key gets longer as you add restrictions.\n\nYou can't create secured API keys from other secured API keys or from your Admin API key.\nThe generated API key can have the same restrictions as the parent API key, or be more restrictive.\n",
    })
    .input(type({ parentApiKey: type('string'), restrictions: SecuredApiKeyRestrictionsSchema }))
    .output(type('string')),
  getAccountCopyIndex: oc
    .route({
      method: 'GET',
      path: '/accountCopyIndex',
      tags: ['search'],
      summary:
        'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`',
      description:
        'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`.\n',
    })
    .input(
      type({
        sourceIndexName: type('string'),
        destinationAppID: type('string'),
        destinationApiKey: type('string'),
        destinationIndexName: type('string'),
        'batchSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getReplaceAllObjects: oc
    .route({
      method: 'GET',
      path: '/replaceAllObjects',
      tags: ['search'],
      summary: 'Replace all records in an index',
      description:
        "This method replaces all records in an index without interrupting ongoing searches.\n\nIt combines [batch](https://www.algolia.com/doc/rest-api/search/batch) and [copy/move](https://www.algolia.com/doc/rest-api/search/operation-index) index operations:\n1. Copy settings, synonyms, and rules to a temporary index.\n2. Add the records from the `objects` parameter to the temporary index.\n3. Replace the original index with the temporary one.\n\nNotes:\n- If there's an error during one of these steps, the temporary index is deleted if your API key has the `deleteIndex` ACL.\n- If your API key restricts access to specific indices, make sure it also grants access to the temporary index `INDEX_NAME_tmp_*` (replace `INDEX_NAME` with the name of your original index).\n- This method is subject to [indexing rate limits](https://support.algolia.com/hc/en-us/articles/4406975251089-Is-there-a-rate-limit-for-indexing-on-Algolia).\n- The response includes the results of the individual API requests.\n- This method creates a temporary index, which temporarily doubles your record count.\n- Algolia doesn't count the three days with the highest number of records toward your monthly usage.\n",
    })
    .input(
      type({
        indexName: type('string'),
        objects: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({})).array(),
        ),
        'batchSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'scopes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ScopeTypeSchema).array(),
        ),
      }),
    )
    .output(ReplaceAllObjectsResponseSchema),
  getReplaceAllObjectsWithTransformation: oc
    .route({
      method: 'GET',
      path: '/replaceAllObjectsWithTransformation',
      tags: ['search'],
      summary: 'Replace all records in an index',
      description:
        "Replace all records in your index with a new set of records by using the Transformation pipeline in the Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push).\n\nThis method replaces all records without downtime. It performs these operations:\n  1. Copy settings, synonyms, and rules from your original index to a temporary index.\n  2. Add your new records to the temporary index.\n  3. Replace your original index with the temporary index.\n\nNotes:\n- Use the `safe` parameter to run these (asynchronous) operations in sequence.\n- The method waits for every ingestion event of the pushed records to succeed before replacing your original index. If ingestion of any record batch fails (for example, the event status is `failed` or `critical`), the method throws an error, leaves your original index untouched, and tries to delete the temporary index.\n- This operation is rate-limited.\n- This method creates a temporary index, which temporarily doubles your record count.\n- Algolia doesn't count the three days with the highest number of records toward your monthly usage.\n- If you're on a legacy plan (before July 2020), this method counts two operations toward your usage (in addition to the number of records): `copySettings` and `moveIndex`.\n- The API key you use for this operation must have access to the index `YourIndex` and the temporary index `YourIndex_tmp`.\n",
    })
    .input(
      type({
        indexName: type('string'),
        objects: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({})).array(),
        ),
        'batchSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'scopes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ScopeTypeSchema).array(),
        ),
      }),
    )
    .output(ReplaceAllObjectsWithTransformationResponseSchema),
  getChunkedBatch: oc
    .route({
      method: 'GET',
      path: '/chunkedBatch',
      tags: ['search'],
      summary: 'Replace all records in an index',
      description:
        'Helper: Chunks the given `objects` list in subset of 1000 elements max in order to make it fit in `batch` requests.\n',
    })
    .input(
      type({
        indexName: type('string'),
        objects: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({})).array(),
        ),
        'action?': ActionSchema,
        'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'batchSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(BatchResponseSchema).array()),
  getSaveObjects: oc
    .route({
      method: 'GET',
      path: '/saveObjects',
      tags: ['search'],
      summary: 'Saves the given array of objects in the given index',
      description:
        'Helper: Saves the given array of objects in the given index. The `chunkedBatch` helper splits this into `batch` requests with at most 1,000 objects each.\n',
    })
    .input(
      type({
        indexName: type('string'),
        objects: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({})).array(),
        ),
        'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'batchSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'requestOptions?': type({}),
      }),
    )
    .output(type(BatchResponseSchema).array()),
  getSaveObjectsWithTransformation: oc
    .route({
      method: 'GET',
      path: '/saveObjectsWithTransformation',
      tags: ['search'],
      summary:
        'Save objects to an Algolia index by leveraging the Transformation pipeline setup using the Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push)',
      description:
        'Helper: Similar to the `saveObjects` method but requires a Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push) to be created first, in order to transform records before indexing them to Algolia. The `region` must have been passed to the client instantiation method.\n',
    })
    .input(
      type({
        indexName: type('string'),
        objects: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({})).array(),
        ),
        'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'batchSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'requestOptions?': type({}),
      }),
    )
    .output(type(WatchResponseSchema).array()),
  postDeleteObjects: oc
    .route({
      method: 'POST',
      path: '/deleteObjects',
      tags: ['search'],
      summary: 'Deletes every records for the given objectIDs',
      description:
        'Helper: Deletes every records for the given objectIDs. The `chunkedBatch` helper splits this into `batch` requests with at most 1,000 objectIDs each.\n',
    })
    .input(
      type({
        indexName: type('string'),
        objectIDs: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'batchSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'requestOptions?': type({}),
      }),
    )
    .output(type(BatchResponseSchema).array()),
  postPartialUpdateObjects: oc
    .route({
      method: 'POST',
      path: '/partialUpdateObjects',
      tags: ['search'],
      summary:
        'Replaces object content of all the given objects according to their respective `objectID` field',
      description:
        'Helper: Replaces object content of all the given objects according to their respective `objectID` field. The `chunkedBatch` helper splits this into `batch` requests with at most 1,000 objects each.\n',
    })
    .input(
      type({
        indexName: type('string'),
        objects: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({})).array(),
        ),
        'createIfNotExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'batchSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'requestOptions?': type({}),
      }),
    )
    .output(type(BatchResponseSchema).array()),
  postPartialUpdateObjectsWithTransformation: oc
    .route({
      method: 'POST',
      path: '/partialUpdateObjectsWithTransformation',
      tags: ['search'],
      summary:
        'Save objects to an Algolia index by leveraging the Transformation pipeline setup using the Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push)',
      description:
        'Helper: Similar to the `partialUpdateObjects` method but requires a Push connector (https://www.algolia.com/doc/guides/sending-and-managing-data/send-and-update-your-data/connectors/push) to be created first, in order to transform records before indexing them to Algolia. The `region` must have been passed to the client instantiation method.\n',
    })
    .input(
      type({
        indexName: type('string'),
        objects: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({})).array(),
        ),
        'createIfNotExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'waitForTasks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'batchSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'requestOptions?': type({}),
      }),
    )
    .output(type(WatchResponseSchema).array()),
  getIndexExists: oc
    .route({
      method: 'GET',
      path: '/indexExists',
      tags: ['search'],
      summary: 'Check if an index exists or not',
      description:
        "You can initialize an index with any name. The index is created on Algolia's servers when you add objects or set settings. To prevent accidentally creating new indices, or changing existing indices, you can use the exists method. The exists method returns a boolean that indicates whether an initialized index has been created.\n",
      successDescription: 'Index exists.',
    })
    .input(type({ indexName: type('string') }))
    .output(type('boolean')),
  getSetClientApiKey: oc
    .route({
      method: 'GET',
      path: '/setClientApiKey',
      tags: ['search'],
      summary: 'Switch the API key used to authenticate requests',
      description: 'Switch the API key used to authenticate requests.\n',
      successStatus: 204,
      successDescription: 'No content.',
    })
    .input(type({ apiKey: type('string') })),
}
