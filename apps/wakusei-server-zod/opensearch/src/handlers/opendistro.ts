import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AsynchronousSearchCommonResponseBodySchema,
  AsynchronousSearchCommonStatsResponseSchema,
  CommonAcknowledgedResponseBaseSchema,
  CommonAggregationsAggregationContainerSchema,
  CommonDurationSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonQueryDslFieldAndFormatSchema,
  CommonQueryDslQueryContainerSchema,
  CommonScriptFieldSchema,
  CommonSequenceNumberSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonSlicedScrollSchema,
  CommonSortResultsSchema,
  CommonSortSchema,
  CommonStringOrStringArraySchema,
  CommonStringifiedBooleanSchema,
  CommonVersionNumberSchema,
  CommonWriteResponseBaseSchema,
  CoreSearchFieldCollapseSchema,
  CoreSearchHighlightSchema,
  CoreSearchPointInTimeReferenceSchema,
  CoreSearchSourceConfigSchema,
  CoreSearchSuggesterSchema,
  CoreSearchTrackHitsSchema,
  IsmCommonChangeResponseSchema,
  IsmCommonExplainIndexResponseSchema,
  IsmCommonGetPoliciesResponseSchema,
  IsmCommonIncludeStateSchema,
  IsmCommonPolicySchema,
  IsmCommonPolicyWithMetadataSchema,
  IsmCommonPutPolicyResponseSchema,
  IsmCommonRefreshSearchAnalyzersResponseSchema,
  KnnCommonKnnStatNameSchema,
  KnnCommonStatsSchema,
  RollupsCommonExplainEntitiesSchema,
  RollupsCommonRollupEntitySchema,
  RollupsCommonRollupSchema,
  SecurityCommonAccountDetailsSchema,
  SecurityCommonActionGroupsMapSchema,
  SecurityCommonAllowListConfigSchema,
  SecurityCommonAuditLogsConfigSchema,
  SecurityCommonAuthInfoSchema,
  SecurityCommonComplianceConfigSchema,
  SecurityCommonDashboardsInfoSchema,
  SecurityCommonDistinguishedNamesMapSchema,
  SecurityCommonDynamicOptionsSchema,
  SecurityCommonGetCertificatesSchema,
  SecurityCommonHealthInfoSchema,
  SecurityCommonIndexPermissionSchema,
  SecurityCommonMultiTenancyConfigSchema,
  SecurityCommonOkSchema,
  SecurityCommonPermissionsInfoSchema,
  SecurityCommonRoleMappingsSchema,
  SecurityCommonRolesMapSchema,
  SecurityCommonSSLInfoSchema,
  SecurityCommonSecurityConfigSchema,
  SecurityCommonTenantInfoSchema,
  SecurityCommonTenantPermissionSchema,
  SecurityCommonTenantsMapSchema,
  SecurityCommonUserAttributesSchema,
  SecurityCommonUsersMapSchema,
  SqlCommonExplainResponseSchema,
  SqlCommonQueryResponseSchema,
  SqlCommonSqlCloseResponseSchema,
  SqlCommonSqlSettingsResponseSchema,
} from '../components'

export const getOpendistroSecuritySslinfo = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/sslinfo',
    description: 'Retrieves information about the SSL configuration.',
  })
  .input(
    z.object({
      show_dn: CommonStringifiedBooleanSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonSSLInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroAsynchronousSearch = os
  .route({
    method: 'POST',
    path: '/_opendistro/_asynchronous_search',
    description: 'Performs an asynchronous search.',
    deprecated: true,
  })
  .input(
    z.object({
      index: z.string().exactOptional(),
      keep_alive: z.string().exactOptional(),
      keep_on_completion: z.stringbool().exactOptional(),
      wait_for_completion_timeout: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      aggregations: z
        .record(z.string(), CommonAggregationsAggregationContainerSchema)
        .meta({
          description: 'Defines the aggregations that are run as part of the search request.',
        })
        .exactOptional(),
      collapse: CoreSearchFieldCollapseSchema.exactOptional(),
      explain: z
        .boolean()
        .meta({
          description:
            'If `true`, returns detailed information about score computation as part of a hit.',
        })
        .exactOptional(),
      ext: z
        .record(z.string(), z.object({}))
        .meta({ description: 'Configuration of search extensions defined by OpenSearch plugins.' })
        .exactOptional(),
      from: z
        .number()
        .meta({
          description:
            'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        })
        .exactOptional(),
      highlight: CoreSearchHighlightSchema.exactOptional(),
      track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
      indices_boost: z
        .array(z.record(z.string(), z.number()))
        .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
        .exactOptional(),
      docvalue_fields: z
        .array(CommonQueryDslFieldAndFormatSchema)
        .meta({
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
        })
        .exactOptional(),
      min_score: z
        .number()
        .meta({
          description:
            'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
        })
        .exactOptional(),
      post_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      profile: z
        .boolean()
        .meta({
          description:
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
        })
        .exactOptional(),
      query: CommonQueryDslQueryContainerSchema.exactOptional(),
      script_fields: z
        .record(z.string(), CommonScriptFieldSchema)
        .meta({
          description: 'Retrieve a script evaluation (based on different fields) for each hit.',
        })
        .exactOptional(),
      search_after: CommonSortResultsSchema.exactOptional(),
      size: z
        .number()
        .meta({
          description:
            'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
        })
        .exactOptional(),
      slice: CommonSlicedScrollSchema.exactOptional(),
      sort: CommonSortSchema.exactOptional(),
      _source: CoreSearchSourceConfigSchema.exactOptional(),
      fields: z
        .array(CommonQueryDslFieldAndFormatSchema)
        .meta({
          description:
            'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
        })
        .exactOptional(),
      suggest: CoreSearchSuggesterSchema.exactOptional(),
      terminate_after: z
        .int32()
        .meta({
          description:
            'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
        })
        .exactOptional(),
      timeout: z
        .string()
        .meta({
          description:
            'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
        })
        .exactOptional(),
      track_scores: z
        .boolean()
        .meta({
          description:
            'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
        })
        .exactOptional(),
      version: z
        .boolean()
        .meta({ description: 'If `true`, returns document version as part of a hit.' })
        .exactOptional(),
      seq_no_primary_term: z
        .boolean()
        .meta({
          description:
            'If `true`, returns sequence number and primary term of the last modification of each hit.',
        })
        .exactOptional(),
      stored_fields: CommonFieldsSchema.exactOptional(),
      pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
      stats: z
        .array(z.string())
        .meta({
          description:
            'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
        })
        .exactOptional(),
    }),
  )
  .output(AsynchronousSearchCommonResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroAsynchronousSearchStats = os
  .route({
    method: 'GET',
    path: '/_opendistro/_asynchronous_search/stats',
    description:
      'Monitors any asynchronous searches that are `running`, `completed`, or `persisted`.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(AsynchronousSearchCommonStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroAsynchronousSearchId = os
  .route({
    method: 'GET',
    path: '/_opendistro/_asynchronous_search/{id}',
    description: 'Gets partial responses from an asynchronous search.',
    deprecated: true,
  })
  .input(
    z.object({
      id: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(AsynchronousSearchCommonResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOpendistroAsynchronousSearchId = os
  .route({
    method: 'DELETE',
    path: '/_opendistro/_asynchronous_search/{id}',
    description: 'Deletes any responses from an asynchronous search.',
    deprecated: true,
  })
  .input(
    z.object({
      id: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.object({ acknowledged: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroIsmAdd = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ism/add',
    description: 'Adds a policy to an index.',
    deprecated: true,
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      policy_id: z.string().meta({ description: 'The ID of the policy to add.' }),
    }),
  )
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroIsmAddIndex = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ism/add/{index}',
    description: 'Adds a policy to an index.',
    deprecated: true,
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      policy_id: z.string().meta({ description: 'The ID of the policy to add.' }),
    }),
  )
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroIsmChangePolicy = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ism/change_policy',
    description: 'Updates the managed index policy to a new policy.',
    deprecated: true,
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      policy_id: z.string().meta({ description: 'The ID of the new policy.' }),
      state: z.string().meta({ description: 'The state to transition to.' }).exactOptional(),
      include: z
        .array(IsmCommonIncludeStateSchema)
        .meta({ description: 'The states to include in the policy change.' })
        .exactOptional(),
    }),
  )
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroIsmChangePolicyIndex = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ism/change_policy/{index}',
    description: 'Updates the managed index policy to a new policy.',
    deprecated: true,
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      policy_id: z.string().meta({ description: 'The ID of the new policy.' }),
      state: z.string().meta({ description: 'The state to transition to.' }).exactOptional(),
      include: z
        .array(IsmCommonIncludeStateSchema)
        .meta({ description: 'The states to include in the policy change.' })
        .exactOptional(),
    }),
  )
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroIsmExplain = os
  .route({
    method: 'GET',
    path: '/_opendistro/_ism/explain',
    description: 'Retrieves the currently applied policy on the specified indexes.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IsmCommonExplainIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroIsmExplain = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ism/explain',
    description: 'Retrieves the currently applied policy on the specified indexes.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IsmCommonExplainIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroIsmExplainIndex = os
  .route({
    method: 'GET',
    path: '/_opendistro/_ism/explain/{index}',
    description: 'Retrieves the currently applied policy on the specified indexes.',
    deprecated: true,
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IsmCommonExplainIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroIsmExplainIndex = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ism/explain/{index}',
    description: 'Retrieves the currently applied policy on the specified indexes.',
    deprecated: true,
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IsmCommonExplainIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroIsmPolicies = os
  .route({
    method: 'GET',
    path: '/_opendistro/_ism/policies',
    description: 'Retrieves the policies.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IsmCommonGetPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroIsmPolicies = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_ism/policies',
    description: 'Creates or updates policies.',
    deprecated: true,
  })
  .input(
    z.object({
      if_primary_term: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      if_seq_no: CommonSequenceNumberSchema.exactOptional(),
      policyID: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      policy: IsmCommonPolicySchema.exactOptional(),
    }),
  )
  .output(IsmCommonPutPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroIsmPoliciesPolicyId = os
  .route({
    method: 'GET',
    path: '/_opendistro/_ism/policies/{policy_id}',
    description: 'Retrieves a specific policy.',
    deprecated: true,
  })
  .input(
    z.object({
      policy_id: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IsmCommonPolicyWithMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroIsmPoliciesPolicyId = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_ism/policies/{policy_id}',
    description: 'Creates or updates a policy.',
    deprecated: true,
  })
  .input(
    z.object({
      policy_id: z.string(),
      if_primary_term: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      if_seq_no: CommonSequenceNumberSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      policy: IsmCommonPolicySchema.exactOptional(),
    }),
  )
  .output(IsmCommonPutPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOpendistroIsmPoliciesPolicyId = os
  .route({
    method: 'DELETE',
    path: '/_opendistro/_ism/policies/{policy_id}',
    description: 'Deletes a policy.',
    deprecated: true,
  })
  .input(
    z.object({
      policy_id: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroIsmRemove = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ism/remove',
    description: 'Removes a policy from an index.',
    deprecated: true,
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroIsmRemoveIndex = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ism/remove/{index}',
    description: 'Removes a policy from an index.',
    deprecated: true,
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroIsmRetry = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ism/retry',
    description: 'Retries the failed action for an index.',
    deprecated: true,
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      state: z.string().meta({ description: 'The state to retry.' }),
    }),
  )
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroIsmRetryIndex = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ism/retry/{index}',
    description: 'Retries the failed action for an index.',
    deprecated: true,
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      state: z.string().meta({ description: 'The state to retry.' }),
    }),
  )
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroKnnStatsStat = os
  .route({
    method: 'GET',
    path: '/_opendistro/_knn/stats/{stat}',
    description: 'Provides information about the current status of the k-NN plugin.',
    deprecated: true,
  })
  .input(
    z.object({
      stat: z.union([
        KnnCommonKnnStatNameSchema,
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(KnnCommonKnnStatNameSchema),
          )
          .meta({
            description:
              'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
          }),
      ]),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(KnnCommonStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroKnnWarmupIndex = os
  .route({
    method: 'GET',
    path: '/_opendistro/_knn/warmup/{index}',
    description:
      'Preloads native library files into memory, reducing initial search latency for specified indexes.',
    deprecated: true,
  })
  .input(
    z.object({
      index: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
        }),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroKnnNodeIdStatsStat = os
  .route({
    method: 'GET',
    path: '/_opendistro/_knn/{node_id}/stats/{stat}',
    description: 'Provides information about the current status of the k-NN plugin.',
    deprecated: true,
  })
  .input(
    z.object({
      node_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
        }),
      stat: z.union([
        KnnCommonKnnStatNameSchema,
        z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(KnnCommonKnnStatNameSchema),
          )
          .meta({
            description:
              'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
          }),
      ]),
      timeout: CommonDurationSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(KnnCommonStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroPpl = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ppl',
    description: 'Executes a PPL query against OpenSearch indexes.',
    deprecated: true,
    successDescription: 'Returns query results and metadata.',
  })
  .input(
    z.object({
      format: z.string().exactOptional(),
      sanitize: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      query: z.string().meta({ description: 'The SQL query string to execute.' }).exactOptional(),
      filter: z
        .object({})
        .meta({ description: 'The filter to apply to query results.' })
        .exactOptional(),
      fetch_size: z
        .int()
        .meta({ description: 'The number of results to return in each response.' })
        .exactOptional(),
    }),
  )
  .output(SqlCommonQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroPplExplain = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ppl/_explain',
    description: 'Returns the execution plan for a PPL query.',
    deprecated: true,
    successDescription: 'Returns the query execution plan.',
  })
  .input(
    z.object({
      format: z.string().exactOptional(),
      sanitize: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      query: z.string().meta({ description: 'The SQL query to explain.' }).exactOptional(),
      filter: z
        .object({})
        .meta({ description: 'The filter to apply when explaining the query.' })
        .exactOptional(),
      fetch_size: z
        .int()
        .meta({ description: 'The number of results to analyze.' })
        .exactOptional(),
    }),
  )
  .output(SqlCommonExplainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroPplStats = os
  .route({
    method: 'GET',
    path: '/_opendistro/_ppl/stats',
    description: 'Retrieves performance metrics for the PPL plugin.',
    deprecated: true,
    successDescription: 'Returns plugin performance metrics.',
  })
  .input(
    z.object({
      format: z.string().exactOptional(),
      sanitize: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroPplStats = os
  .route({
    method: 'POST',
    path: '/_opendistro/_ppl/stats',
    description: 'Retrieves filtered performance metrics for the PPL plugin.',
    deprecated: true,
    successDescription: 'Returns filtered plugin performance metrics.',
  })
  .input(
    z.object({
      format: z.string().exactOptional(),
      sanitize: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      start_time: z
        .string()
        .meta({ description: 'When the query execution started.' })
        .exactOptional(),
      end_time: z
        .object({})
        .meta({ description: 'When the query execution ended.' })
        .exactOptional(),
      cluster_name: z
        .object({})
        .meta({ description: 'The name of the cluster executing the query.' })
        .exactOptional(),
      index: z
        .object({})
        .meta({ description: 'The index information for the query.' })
        .exactOptional(),
      query: z.object({}).meta({ description: 'The query information.' }).exactOptional(),
      user: z.object({}).meta({ description: 'The user information.' }).exactOptional(),
      execution_time: z
        .object({})
        .meta({ description: 'The time taken to execute the query.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroRefreshSearchAnalyzersIndex = os
  .route({
    method: 'POST',
    path: '/_opendistro/_refresh_search_analyzers/{index}',
    description: 'Refreshes search analyzers in real time.',
    deprecated: true,
  })
  .input(
    z.object({
      index: CommonIndexNameSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IsmCommonRefreshSearchAnalyzersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroRollupJobsId = os
  .route({
    method: 'GET',
    path: '/_opendistro/_rollup/jobs/{id}',
    description: 'Retrieves an index rollup job configuration by ID.',
    deprecated: true,
    successDescription: 'Returns the requested rollup job configuration.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(RollupsCommonRollupEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroRollupJobsId = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_rollup/jobs/{id}',
    description: 'Creates or updates an index rollup job configuration.',
    deprecated: true,
    successStatus: 201,
    successDescription: 'Returns the created or updated rollup job configuration.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      if_primary_term: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      if_seq_no: CommonSequenceNumberSchema.exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      _id: CommonIdSchema.exactOptional(),
      _seq_no: CommonSequenceNumberSchema.exactOptional(),
      _primary_term: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The primary term of the document.' })
        .exactOptional(),
      _version: CommonVersionNumberSchema.exactOptional(),
      rollup: RollupsCommonRollupSchema.exactOptional(),
    }),
  )
  .output(RollupsCommonRollupEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOpendistroRollupJobsId = os
  .route({
    method: 'DELETE',
    path: '/_opendistro/_rollup/jobs/{id}',
    description: 'Deletes an index rollup job configuration.',
    deprecated: true,
    successDescription: 'Confirms the successful deletion of the rollup job.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroRollupJobsIdExplain = os
  .route({
    method: 'GET',
    path: '/_opendistro/_rollup/jobs/{id}/_explain',
    description: 'Retrieves the execution status information for an index rollup job.',
    deprecated: true,
    successDescription: 'Returns any status information about the rollup job.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(RollupsCommonExplainEntitiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroRollupJobsIdStart = os
  .route({
    method: 'POST',
    path: '/_opendistro/_rollup/jobs/{id}/_start',
    description: 'Starts the execution of an index rollup job.',
    deprecated: true,
    successDescription: 'Confirms the successful start of the rollup job.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroRollupJobsIdStop = os
  .route({
    method: 'POST',
    path: '/_opendistro/_rollup/jobs/{id}/_stop',
    description: 'Stops the execution of an index rollup job.',
    deprecated: true,
    successDescription: 'Confirms the successful stop of the rollup job.',
  })
  .input(
    z.object({
      id: CommonIdSchema,
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiAccount = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/account',
    description: 'Returns account information for the current user.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonAccountDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiAccount = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/account',
    description: 'Changes the password for the current user.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      current_password: z.string().meta({ description: 'The current password.' }),
      password: z.string().meta({ description: 'The new password to set.' }),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiActiongroupsActionGroup = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/actiongroups/{action_group}',
    description: 'Retrieves one action group.',
    deprecated: true,
  })
  .input(
    z.object({
      action_group: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonActionGroupsMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiActiongroupsActionGroup = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/actiongroups/{action_group}',
    description: 'Creates or replaces the specified action group.',
    deprecated: true,
  })
  .input(
    z.object({
      action_group: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      reserved: z.boolean().exactOptional(),
      hidden: z.boolean().exactOptional(),
      allowed_actions: z.array(z.string()).exactOptional(),
      type: z.string().exactOptional(),
      description: z.string().exactOptional(),
      static: z.boolean().exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOpendistroSecurityApiActiongroupsActionGroup = os
  .route({
    method: 'DELETE',
    path: '/_opendistro/_security/api/actiongroups/{action_group}',
    description: 'Deletes the specified action group.',
    deprecated: true,
  })
  .input(
    z.object({
      action_group: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOpendistroSecurityApiActiongroupsActionGroup = os
  .route({
    method: 'PATCH',
    path: '/_opendistro/_security/api/actiongroups/{action_group}',
    description: 'Updates the individual attributes of an action group.',
    deprecated: true,
  })
  .input(
    z.object({
      action_group: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiAuditConfig = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/audit/config',
    description: 'Updates the audit configuration.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      compliance: SecurityCommonComplianceConfigSchema.exactOptional(),
      enabled: z.boolean().exactOptional(),
      audit: SecurityCommonAuditLogsConfigSchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSecurityApiAuthtoken = os
  .route({
    method: 'POST',
    path: '/_opendistro/_security/api/authtoken',
    description: 'Returns the authorization token for the current user.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiCache = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/cache',
    description: 'Not supported for the Cache API.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSecurityApiCache = os
  .route({
    method: 'POST',
    path: '/_opendistro/_security/api/cache',
    description: 'Not supported for the Cache API.',
    deprecated: true,
    successStatus: 201,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiCache = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/cache',
    description: 'Not supported for the Cache API.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOpendistroSecurityApiCache = os
  .route({
    method: 'DELETE',
    path: '/_opendistro/_security/api/cache',
    description: "Flushes the Security plugin's user, authentication, and authorization cache.",
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiInternalusersUsername = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/internalusers/{username}',
    description: 'Retrieve information about the specified internal user.',
    deprecated: true,
  })
  .input(
    z.object({
      username: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonUsersMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiInternalusersUsername = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/internalusers/{username}',
    description: 'Creates or replaces the specified user.',
    deprecated: true,
  })
  .input(
    z.object({
      username: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      password: z.string().exactOptional(),
      hash: z.string().exactOptional(),
      reserved: z.boolean().exactOptional(),
      hidden: z.boolean().exactOptional(),
      backend_roles: z.array(z.string()).exactOptional(),
      attributes: SecurityCommonUserAttributesSchema.exactOptional(),
      description: z.string().exactOptional(),
      opendistro_security_roles: z.array(z.string()).exactOptional(),
      static: z.boolean().exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOpendistroSecurityApiInternalusersUsername = os
  .route({
    method: 'DELETE',
    path: '/_opendistro/_security/api/internalusers/{username}',
    description: 'Deletes the specified internal user.',
    deprecated: true,
  })
  .input(
    z.object({
      username: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOpendistroSecurityApiInternalusersUsername = os
  .route({
    method: 'PATCH',
    path: '/_opendistro/_security/api/internalusers/{username}',
    description: 'Updates individual attributes for an internal user.',
    deprecated: true,
  })
  .input(
    z.object({
      username: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSecurityApiInternalusersUsernameAuthtoken = os
  .route({
    method: 'POST',
    path: '/_opendistro/_security/api/internalusers/{username}/authtoken',
    description: 'Generates an authorization token for the specified user.',
    deprecated: true,
  })
  .input(
    z.object({
      username: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSecurityApiMigrate = os
  .route({
    method: 'POST',
    path: '/_opendistro/_security/api/migrate',
    description: 'Migrates the security configuration from v6 to v7.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiPermissionsinfo = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/permissionsinfo',
    description: 'Retrieves the evaluated REST API permissions for the currently logged in user.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonPermissionsInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiRolesRole = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/roles/{role}',
    description: 'Retrieves one role.',
    deprecated: true,
  })
  .input(
    z.object({
      role: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonRolesMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiRolesRole = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/roles/{role}',
    description: 'Creates or replaces the specified role.',
    deprecated: true,
  })
  .input(
    z.object({
      role: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      reserved: z.boolean().exactOptional(),
      hidden: z.boolean().exactOptional(),
      description: z.string().exactOptional(),
      cluster_permissions: z.array(z.string()).exactOptional(),
      index_permissions: z.array(SecurityCommonIndexPermissionSchema).exactOptional(),
      tenant_permissions: z.array(SecurityCommonTenantPermissionSchema).exactOptional(),
      static: z.boolean().exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOpendistroSecurityApiRolesRole = os
  .route({
    method: 'DELETE',
    path: '/_opendistro/_security/api/roles/{role}',
    description: 'Deletes the specified role.',
    deprecated: true,
  })
  .input(
    z.object({
      role: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOpendistroSecurityApiRolesRole = os
  .route({
    method: 'PATCH',
    path: '/_opendistro/_security/api/roles/{role}',
    description: 'Updates the individual attributes of a role.',
    deprecated: true,
  })
  .input(
    z.object({
      role: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiRolesmappingRole = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/rolesmapping/{role}',
    description: 'Retrieves the specified role mapping.',
    deprecated: true,
  })
  .input(
    z.object({
      role: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonRoleMappingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiRolesmappingRole = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/rolesmapping/{role}',
    description: 'Creates or replaces the specified role mapping.',
    deprecated: true,
  })
  .input(
    z.object({
      role: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      hosts: z.array(z.string()).exactOptional(),
      users: z.array(z.string()).exactOptional(),
      reserved: z.boolean().exactOptional(),
      hidden: z.boolean().exactOptional(),
      backend_roles: z.array(z.string()).exactOptional(),
      and_backend_roles: z.array(z.string()).exactOptional(),
      description: z.string().exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOpendistroSecurityApiRolesmappingRole = os
  .route({
    method: 'DELETE',
    path: '/_opendistro/_security/api/rolesmapping/{role}',
    description: 'Deletes the specified role mapping.',
    deprecated: true,
  })
  .input(
    z.object({
      role: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOpendistroSecurityApiRolesmappingRole = os
  .route({
    method: 'PATCH',
    path: '/_opendistro/_security/api/rolesmapping/{role}',
    description: 'Updates the individual attributes of a role mapping.',
    deprecated: true,
  })
  .input(
    z.object({
      role: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiSecurityconfig = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/securityconfig',
    description: 'Returns the current Security plugin configuration in a JSON format.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonSecurityConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOpendistroSecurityApiSecurityconfig = os
  .route({
    method: 'PATCH',
    path: '/_opendistro/_security/api/securityconfig',
    description:
      'Updates the existing security configuration using the REST API. Requires super admin or REST API permissions.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiSecurityconfigConfig = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/securityconfig/config',
    description:
      'Updates the settings for an existing security configuration. Requires super admin or REST API permissions.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      dynamic: SecurityCommonDynamicOptionsSchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiSslCerts = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/ssl/certs',
    description: 'Retrieves the cluster security certificates.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonGetCertificatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiSslTransportReloadcerts = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/ssl/transport/reloadcerts',
    description: 'Reloads the transport communication certificates.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiSslHttpReloadcerts = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/ssl/http/reloadcerts',
    description: 'Reloads the HTTP communication certificates.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiNodesdnClusterName = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/nodesdn/{cluster_name}',
    description:
      'Retrieves all node distinguished names. Requires super admin or REST API permissions.',
    deprecated: true,
    successDescription: 'Show `nodesDn` setting for given cluster.',
  })
  .input(
    z.object({
      cluster_name: z.string(),
      show_all: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonDistinguishedNamesMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiNodesdnClusterName = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/nodesdn/{cluster_name}',
    description:
      'Adds or updates the specified distinguished names in the cluster or node allowlist. Requires super admin or REST API permissions.',
    deprecated: true,
  })
  .input(
    z.object({
      cluster_name: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      nodes_dn: z.array(z.string()).exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOpendistroSecurityApiNodesdnClusterName = os
  .route({
    method: 'DELETE',
    path: '/_opendistro/_security/api/nodesdn/{cluster_name}',
    description:
      'Deletes all distinguished names in the specified cluster or node allowlist. Requires super admin or REST API permissions.',
    deprecated: true,
  })
  .input(
    z.object({
      cluster_name: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOpendistroSecurityApiNodesdnClusterName = os
  .route({
    method: 'PATCH',
    path: '/_opendistro/_security/api/nodesdn/{cluster_name}',
    description:
      'Updates the distinguished cluster name for the specified cluster. Requires super admin or REST API permissions.',
    deprecated: true,
  })
  .input(
    z.object({
      cluster_name: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiTenancyConfig = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/tenancy/config',
    description:
      'Retrieves the multi-tenancy configuration. Requires super admin or REST API permissions.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonMultiTenancyConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiTenancyConfig = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/tenancy/config',
    description:
      'Creates or replaces the multi-tenancy configuration. Requires super admin or REST API permissions.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      default_tenant: z.string().exactOptional(),
      private_tenant_enabled: z.boolean().exactOptional(),
      multitenancy_enabled: z.boolean().exactOptional(),
      sign_in_options: z.array(z.string()).exactOptional(),
    }),
  )
  .output(SecurityCommonMultiTenancyConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiTenants = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/tenants',
    description: 'Retrieves all tenants.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonTenantsMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOpendistroSecurityApiTenants = os
  .route({
    method: 'PATCH',
    path: '/_opendistro/_security/api/tenants',
    description: 'Adds, deletes, or modifies multiple tenants in a single request.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiTenantsTenant = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/tenants/{tenant}',
    description: 'Retrieves the specified tenant.',
    deprecated: true,
  })
  .input(
    z.object({
      tenant: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonTenantsMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiTenantsTenant = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/tenants/{tenant}',
    description: 'Creates or replaces the specified tenant.',
    deprecated: true,
  })
  .input(
    z.object({
      tenant: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      description: z.string().exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOpendistroSecurityApiTenantsTenant = os
  .route({
    method: 'DELETE',
    path: '/_opendistro/_security/api/tenants/{tenant}',
    description: 'Deletes the specified tenant.',
    deprecated: true,
  })
  .input(
    z.object({
      tenant: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOpendistroSecurityApiTenantsTenant = os
  .route({
    method: 'PATCH',
    path: '/_opendistro/_security/api/tenants/{tenant}',
    description: 'Adds, deletes, or modifies a single tenant.',
    deprecated: true,
  })
  .input(
    z.object({
      tenant: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiUser = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/user',
    description: 'Retrieve all internal users. Legacy API.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonUsersMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiUserUsername = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/user/{username}',
    description: 'Retrieve one user. Legacy API.',
    deprecated: true,
  })
  .input(
    z.object({
      username: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonUsersMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiUserUsername = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/user/{username}',
    description: 'Creates or replaces the specified user. Legacy API.',
    deprecated: true,
  })
  .input(
    z.object({
      username: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      password: z.string().exactOptional(),
      hash: z.string().exactOptional(),
      reserved: z.boolean().exactOptional(),
      hidden: z.boolean().exactOptional(),
      backend_roles: z.array(z.string()).exactOptional(),
      attributes: SecurityCommonUserAttributesSchema.exactOptional(),
      description: z.string().exactOptional(),
      opendistro_security_roles: z.array(z.string()).exactOptional(),
      static: z.boolean().exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOpendistroSecurityApiUserUsername = os
  .route({
    method: 'DELETE',
    path: '/_opendistro/_security/api/user/{username}',
    description: 'Delete the specified user. Legacy API.',
    deprecated: true,
  })
  .input(
    z.object({
      username: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSecurityApiUserUsernameAuthtoken = os
  .route({
    method: 'POST',
    path: '/_opendistro/_security/api/user/{username}/authtoken',
    description: 'Generates authorization token for the given user. Legacy API. Not Implemented.',
    deprecated: true,
    successStatus: 201,
  })
  .input(
    z.object({
      username: z.string(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiValidate = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/validate',
    description:
      'Checks whether the v6 security configuration is valid and ready to be migrated to v7.',
    deprecated: true,
  })
  .input(
    z.object({
      accept_invalid: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityApiAllowlist = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/api/allowlist',
    description: 'Retrieves the current list of allowed APIs accessible to a normal user.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonAllowListConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSecurityApiAllowlist = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_security/api/allowlist',
    description:
      'Creates or replaces APIs permitted for users on the allow list. Requires a super admin certificate or REST API permissions.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      enabled: z.boolean().exactOptional(),
      requests: z
        .record(z.string(), z.array(z.string()))
        .meta({ description: 'An object with APIs as key and array of HTTP methods as values.' })
        .exactOptional(),
    }),
  )
  .output(SecurityCommonAllowListConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOpendistroSecurityApiAllowlist = os
  .route({
    method: 'PATCH',
    path: '/_opendistro/_security/api/allowlist',
    description: 'Updates the current list of APIs accessible for users on the allow list.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonAllowListConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityAuthinfo = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/authinfo',
    description:
      'Returns or updates authentication information for the currently authenticated user.',
    deprecated: true,
  })
  .input(
    z.object({
      auth_type: z.string().exactOptional(),
      verbose: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonAuthInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSecurityAuthinfo = os
  .route({
    method: 'POST',
    path: '/_opendistro/_security/authinfo',
    description:
      'Returns or updates authentication information for the currently authenticated user.',
    deprecated: true,
  })
  .input(
    z.object({
      auth_type: z.string().exactOptional(),
      verbose: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonAuthInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityHealth = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/health',
    description: 'Checks to see if the Security plugin is running.',
    deprecated: true,
  })
  .input(
    z.object({
      mode: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonHealthInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSecurityHealth = os
  .route({
    method: 'POST',
    path: '/_opendistro/_security/health',
    description: 'Checks to see if the Security plugin is running.',
    deprecated: true,
  })
  .input(
    z.object({
      mode: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonHealthInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityKibanainfo = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/kibanainfo',
    description:
      'Retrieves the current values for dynamic security settings for OpenSearch Dashboards.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonDashboardsInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSecurityKibanainfo = os
  .route({
    method: 'POST',
    path: '/_opendistro/_security/kibanainfo',
    description:
      'Retrieves the current values for dynamic security settings for OpenSearch Dashboards.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonDashboardsInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSecurityTenantinfo = os
  .route({
    method: 'GET',
    path: '/_opendistro/_security/tenantinfo',
    description:
      'Retrieves the names of current tenants. Requires super admin or `kibanaserver` permissions.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonTenantInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSecurityTenantinfo = os
  .route({
    method: 'POST',
    path: '/_opendistro/_security/tenantinfo',
    description:
      'Retrieves the names of current tenants. Requires super admin or `kibanaserver` permissions.',
    deprecated: true,
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SecurityCommonTenantInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSql = os
  .route({
    method: 'POST',
    path: '/_opendistro/_sql',
    description: 'Executes SQL or PPL queries against OpenSearch indexes.',
    deprecated: true,
    successDescription: 'Returns query results and metadata.',
  })
  .input(
    z.object({
      format: z.string().exactOptional(),
      sanitize: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      query: z.string().meta({ description: 'The SQL query string to execute.' }).exactOptional(),
      filter: z
        .object({})
        .meta({ description: 'The filter to apply to query results.' })
        .exactOptional(),
      fetch_size: z
        .int()
        .meta({ description: 'The number of results to return in each response.' })
        .exactOptional(),
    }),
  )
  .output(SqlCommonQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSqlExplain = os
  .route({
    method: 'POST',
    path: '/_opendistro/_sql/_explain',
    description: 'Returns the execution plan for a SQL or PPL query.',
    deprecated: true,
    successDescription: 'Returns the query execution plan.',
  })
  .input(
    z.object({
      format: z.string().exactOptional(),
      sanitize: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      query: z.string().meta({ description: 'The SQL query to explain.' }).exactOptional(),
      filter: z
        .object({})
        .meta({ description: 'The filter to apply when explaining the query.' })
        .exactOptional(),
      fetch_size: z
        .int()
        .meta({ description: 'The number of results to analyze.' })
        .exactOptional(),
    }),
  )
  .output(SqlCommonExplainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSqlClose = os
  .route({
    method: 'POST',
    path: '/_opendistro/_sql/close',
    description: 'Closes an open cursor to free server-side resources.',
    deprecated: true,
    successDescription: 'Returns cursor closing status.',
  })
  .input(
    z.object({
      format: z.string().exactOptional(),
      sanitize: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      cursor: z.string().meta({ description: 'The cursor identifier to close.' }).exactOptional(),
    }),
  )
  .output(SqlCommonSqlCloseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOpendistroSqlSettings = os
  .route({
    method: 'PUT',
    path: '/_opendistro/_sql/settings',
    description: 'Updates SQL plugin settings in the OpenSearch cluster configuration.',
    deprecated: true,
    successDescription: 'Returns the updated SQL settings.',
  })
  .input(
    z.object({
      format: z.string().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(SqlCommonSqlSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOpendistroSqlStats = os
  .route({
    method: 'GET',
    path: '/_opendistro/_sql/stats',
    description: 'Retrieves performance metrics for the SQL plugin.',
    deprecated: true,
    successDescription: 'Returns plugin performance metrics.',
  })
  .input(
    z.object({
      format: z.string().exactOptional(),
      sanitize: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOpendistroSqlStats = os
  .route({
    method: 'POST',
    path: '/_opendistro/_sql/stats',
    description: 'Retrieves filtered performance metrics for the SQL plugin.',
    deprecated: true,
    successDescription: 'Returns filtered plugin performance metrics.',
  })
  .input(
    z.object({
      format: z.string().exactOptional(),
      sanitize: z.stringbool().default(true).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      start_time: z
        .string()
        .meta({ description: 'When the query execution started.' })
        .exactOptional(),
      end_time: z
        .object({})
        .meta({ description: 'When the query execution ended.' })
        .exactOptional(),
      cluster_name: z
        .object({})
        .meta({ description: 'The name of the cluster executing the query.' })
        .exactOptional(),
      index: z
        .object({})
        .meta({ description: 'The index information for the query.' })
        .exactOptional(),
      query: z.object({}).meta({ description: 'The query information.' }).exactOptional(),
      user: z.object({}).meta({ description: 'The user information.' }).exactOptional(),
      execution_time: z
        .object({})
        .meta({ description: 'The time taken to execute the query.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
