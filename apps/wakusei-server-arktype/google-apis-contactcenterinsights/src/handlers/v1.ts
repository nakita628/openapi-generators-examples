import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleCloudContactcenterinsightsV1AnalysisResultSchema,
  GoogleCloudContactcenterinsightsV1AnalysisSchema,
  GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema,
  GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema,
  GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema,
  GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema,
  GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema,
  GoogleCloudContactcenterinsightsV1ConversationSchema,
  GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema,
  GoogleCloudContactcenterinsightsV1DialogflowIntentSchema,
  GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema,
  GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema,
  GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema,
  GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema,
  GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema,
  GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema,
  GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema,
  GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema,
  GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema,
  GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema,
  GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema,
  GoogleCloudContactcenterinsightsV1ListViewsResponseSchema,
  GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema,
  GoogleCloudContactcenterinsightsV1PhraseMatcherSchema,
  GoogleCloudContactcenterinsightsV1RedactionConfigSchema,
  GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema,
  GoogleCloudContactcenterinsightsV1ViewSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from '../components'

export const getV1IssueModelCalculateIssueModelStats = os
  .route({
    method: 'GET',
    path: '/v1/{issueModel}:calculateIssueModelStats',
    tags: ['projects'],
    description: "Gets an issue model's statistics.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      issueModel: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LocationConversationsCalculateStats = os
  .route({
    method: 'GET',
    path: '/v1/{location}/conversations:calculateStats',
    tags: ['projects'],
    description: 'Gets conversation statistics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      location: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Gets a view.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'view?': type("'CONVERSATION_VIEW_UNSPECIFIED' | 'FULL' | 'BASIC'"),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1ViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Deletes a view.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Updates a view.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time at which this view was created.',
      ),
      'displayName?': type('string').describe('The human-readable display name of the view.'),
      'updateTime?': type('string').describe(
        'Output only. The most recent time at which the view was updated.',
      ),
      'value?': type('string').describe('String with specific view properties, must be non-empty.'),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1ViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameOperations = os
  .route({
    method: 'GET',
    path: '/v1/{name}/operations',
    tags: ['projects'],
    description:
      "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleLongrunningListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1/{name}:cancel',
    tags: ['projects'],
    description:
      "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameDeploy = os
  .route({
    method: 'POST',
    path: '/v1/{name}:deploy',
    tags: ['projects'],
    description:
      'Deploys an issue model. Returns an error if a model is already deployed. An issue model can only be used in analysis after it has been deployed.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameUndeploy = os
  .route({
    method: 'POST',
    path: '/v1/{name}:undeploy',
    tags: ['projects'],
    description:
      'Undeploys an issue model. An issue model can not be used in analysis after it has been undeployed.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAnalyses = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/analyses',
    tags: ['projects'],
    description: 'Lists analyses.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentAnalyses = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/analyses',
    tags: ['projects'],
    description:
      'Creates an analysis. The long running operation is done when the analysis has completed.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'analysisResult?': GoogleCloudContactcenterinsightsV1AnalysisResultSchema,
      'annotatorSelector?': GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema,
      'createTime?': type('string').describe(
        'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
      ),
      'name?': type('string').describe(
        'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
      ),
      'requestTime?': type('string').describe(
        'Output only. The time at which the analysis was requested.',
      ),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentConversations = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/conversations',
    tags: ['projects'],
    description: 'Lists conversations.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'view?': type("'CONVERSATION_VIEW_UNSPECIFIED' | 'FULL' | 'BASIC'"),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentConversations = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/conversations',
    tags: ['projects'],
    description: 'Creates a conversation.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'conversationId?': type('string'),
      'agentId?': type('string').describe(
        'An opaque, user-specified string representing the human agent who handled the conversation.',
      ),
      'callMetadata?': GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema,
      'createTime?': type('string').describe(
        'Output only. The time at which the conversation was created.',
      ),
      'dataSource?': GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema,
      'dialogflowIntents?': type({
        '[string]': GoogleCloudContactcenterinsightsV1DialogflowIntentSchema,
      }).describe(
        'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
      ),
      'duration?': type('string').describe('Output only. The duration of the conversation.'),
      'expireTime?': type('string').describe(
        'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
      ),
      'labels?': type({ '[string]': 'string' }).describe(
        'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
      ),
      'languageCode?': type('string').describe(
        'A user-specified language code for the conversation.',
      ),
      'latestAnalysis?': GoogleCloudContactcenterinsightsV1AnalysisSchema,
      'medium?': type("'MEDIUM_UNSPECIFIED' | 'PHONE_CALL' | 'CHAT'").describe(
        'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
      ),
      'name?': type('string').describe(
        'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
      ),
      'obfuscatedUserId?': type('string').describe(
        'Obfuscated user ID which the customer sent to us.',
      ),
      'runtimeAnnotations?': type(GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema)
        .array()
        .describe(
          'Output only. The annotations that were generated during the customer and agent interaction.',
        ),
      'startTime?': type('string').describe('The time at which the conversation started.'),
      'transcript?': GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema,
      'ttl?': type('string').describe(
        'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
      ),
      'turnCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Output only. The number of turns in the conversation.',
      ),
      'updateTime?': type('string').describe(
        'Output only. The most recent time at which the conversation was updated.',
      ),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentConversationsBulkAnalyze = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/conversations:bulkAnalyze',
    tags: ['projects'],
    description: 'Analyzes multiple conversations in a single request.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'analysisPercentage?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Required. Percentage of selected conversation to analyze, between [0, 100].'),
      'annotatorSelector?': GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema,
      'filter?': type('string').describe(
        'Required. Filter used to select the subset of conversations to analyze.',
      ),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentConversationsIngest = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/conversations:ingest',
    tags: ['projects'],
    description: "Imports conversations and processes them according to the user's configuration.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'conversationConfig?':
        GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema,
      'gcsSource?': GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema,
      'transcriptObjectConfig?':
        GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema,
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentConversationsUpload = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/conversations:upload',
    tags: ['projects'],
    description:
      'Create a longrunning conversation upload operation. This method differs from CreateConversation by allowing audio transcription and optional DLP redaction.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'conversation?': GoogleCloudContactcenterinsightsV1ConversationSchema,
      'conversationId?': type('string').describe(
        "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
      ),
      'redactionConfig?': GoogleCloudContactcenterinsightsV1RedactionConfigSchema,
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentInsightsdataExport = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/insightsdata:export',
    tags: ['projects'],
    description: 'Export insights data to a destination defined in the request body.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'bigQueryDestination?':
        GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema,
      'filter?': type('string').describe(
        'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
      ),
      'kmsKey?': type('string').describe(
        'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
      ),
      'writeDisposition?': type(
        "'WRITE_DISPOSITION_UNSPECIFIED' | 'WRITE_TRUNCATE' | 'WRITE_APPEND'",
      ).describe('Options for what to do if the destination table already exists.'),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentIssueModels = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/issueModels',
    tags: ['projects'],
    description: 'Lists issue models.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentIssueModels = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/issueModels',
    tags: ['projects'],
    description: 'Creates an issue model.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time at which this issue model was created.',
      ),
      'displayName?': type('string').describe('The representative name for the issue model.'),
      'inputDataConfig?': GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema,
      'issueCount?': type('string').describe('Output only. Number of issues in this issue model.'),
      'name?': type('string').describe(
        'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
      ),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'UNDEPLOYED' | 'DEPLOYING' | 'DEPLOYED' | 'UNDEPLOYING' | 'DELETING'",
      ).describe('Output only. State of the model.'),
      'trainingStats?': GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema,
      'updateTime?': type('string').describe(
        'Output only. The most recent time at which the issue model was updated.',
      ),
    }),
  )
  .output(GoogleLongrunningOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentIssues = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/issues',
    tags: ['projects'],
    description: 'Lists issues.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentPhraseMatchers = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/phraseMatchers',
    tags: ['projects'],
    description: 'Lists phrase matchers.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentPhraseMatchers = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/phraseMatchers',
    tags: ['projects'],
    description: 'Creates a phrase matcher.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'activationUpdateTime?': type('string').describe(
        'Output only. The most recent time at which the activation status was updated.',
      ),
      'active?': type('boolean').describe('Applies the phrase matcher only when it is active.'),
      'displayName?': type('string').describe('The human-readable name of the phrase matcher.'),
      'name?': type('string').describe(
        'The resource name of the phrase matcher. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
      ),
      'phraseMatchRuleGroups?': type(GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema)
        .array()
        .describe('A list of phase match rule groups that are included in this matcher.'),
      'revisionCreateTime?': type('string').describe(
        'Output only. The timestamp of when the revision was created. It is also the create time when a new matcher is added.',
      ),
      'revisionId?': type('string').describe(
        'Output only. Immutable. The revision ID of the phrase matcher. A new revision is committed whenever the matcher is changed, except when it is activated or deactivated. A server generated random ID will be used. Example: locations/global/phraseMatchers/my-first-matcher@1234567',
      ),
      'roleMatch?': type(
        "'ROLE_UNSPECIFIED' | 'HUMAN_AGENT' | 'AUTOMATED_AGENT' | 'END_USER' | 'ANY_AGENT'",
      ).describe(
        'The role whose utterances the phrase matcher should be matched against. If the role is ROLE_UNSPECIFIED it will be matched against any utterances in the transcript.',
      ),
      'type?': type("'PHRASE_MATCHER_TYPE_UNSPECIFIED' | 'ALL_OF' | 'ANY_OF'").describe(
        'Required. The type of this phrase matcher.',
      ),
      'updateTime?': type('string').describe(
        'Output only. The most recent time at which the phrase matcher was updated.',
      ),
      'versionTag?': type('string').describe(
        'The customized version tag to use for the phrase matcher. If not specified, it will default to `revision_id`.',
      ),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentViews = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/views',
    tags: ['projects'],
    description: 'Lists views.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1ListViewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentViews = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/views',
    tags: ['projects'],
    description: 'Creates a view.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'createTime?': type('string').describe(
        'Output only. The time at which this view was created.',
      ),
      'displayName?': type('string').describe('The human-readable display name of the view.'),
      'name?': type('string').describe(
        'Immutable. The resource name of the view. Format: projects/{project}/locations/{location}/views/{view}',
      ),
      'updateTime?': type('string').describe(
        'Output only. The most recent time at which the view was updated.',
      ),
      'value?': type('string').describe('String with specific view properties, must be non-empty.'),
    }),
  )
  .output(GoogleCloudContactcenterinsightsV1ViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
