import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV1IssueModelCalculateIssueModelStats: oc
    .route({
      method: 'GET',
      path: '/v1/{issueModel}:calculateIssueModelStats',
      tags: ['projects'],
      description: "Gets an issue model's statistics.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        issueModel: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema),
  getV1LocationConversationsCalculateStats: oc
    .route({
      method: 'GET',
      path: '/v1/{location}/conversations:calculateStats',
      tags: ['projects'],
      description: 'Gets conversation statistics.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        location: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema),
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Gets a view.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        view: v.optional(v.picklist(['CONVERSATION_VIEW_UNSPECIFIED', 'FULL', 'BASIC'])),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ViewSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Deletes a view.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Updates a view.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which this view was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('The human-readable display name of the view.')),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The most recent time at which the view was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('String with specific view properties, must be non-empty.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ViewSchema),
  getV1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema),
  postV1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:cancel',
      tags: ['projects'],
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV1NameDeploy: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:deploy',
      tags: ['projects'],
      description:
        'Deploys an issue model. Returns an error if a model is already deployed. An issue model can only be used in analysis after it has been deployed.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV1NameUndeploy: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:undeploy',
      tags: ['projects'],
      description:
        'Undeploys an issue model. An issue model can not be used in analysis after it has been undeployed.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentAnalyses: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/analyses',
      tags: ['projects'],
      description: 'Lists analyses.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema),
  postV1ParentAnalyses: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/analyses',
      tags: ['projects'],
      description:
        'Creates an analysis. The long running operation is done when the analysis has completed.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        analysisResult: v.optional(GoogleCloudContactcenterinsightsV1AnalysisResultSchema),
        annotatorSelector: v.optional(GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
            ),
          ),
        ),
        requestTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the analysis was requested.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentConversations: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/conversations',
      tags: ['projects'],
      description: 'Lists conversations.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
        view: v.optional(v.picklist(['CONVERSATION_VIEW_UNSPECIFIED', 'FULL', 'BASIC'])),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema),
  postV1ParentConversations: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/conversations',
      tags: ['projects'],
      description: 'Creates a conversation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        conversationId: v.optional(v.string()),
        agentId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque, user-specified string representing the human agent who handled the conversation.',
            ),
          ),
        ),
        callMetadata: v.optional(GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which the conversation was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dataSource: v.optional(GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema),
        dialogflowIntents: v.optional(
          v.pipe(
            v.record(v.string(), GoogleCloudContactcenterinsightsV1DialogflowIntentSchema),
            v.description(
              'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The duration of the conversation.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        expireTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
            ),
          ),
        ),
        languageCode: v.optional(
          v.pipe(v.string(), v.description('A user-specified language code for the conversation.')),
        ),
        latestAnalysis: v.optional(GoogleCloudContactcenterinsightsV1AnalysisSchema),
        medium: v.optional(
          v.pipe(
            v.picklist(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT']),
            v.description(
              'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
            ),
          ),
        ),
        obfuscatedUserId: v.optional(
          v.pipe(v.string(), v.description('Obfuscated user ID which the customer sent to us.')),
        ),
        runtimeAnnotations: v.optional(
          v.pipe(
            v.array(GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema),
            v.description(
              'Output only. The annotations that were generated during the customer and agent interaction.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        startTime: v.optional(
          v.pipe(v.string(), v.description('The time at which the conversation started.')),
        ),
        transcript: v.optional(GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema),
        ttl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
            ),
          ),
        ),
        turnCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Output only. The number of turns in the conversation.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The most recent time at which the conversation was updated.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ConversationSchema),
  postV1ParentConversationsBulkAnalyze: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/conversations:bulkAnalyze',
      tags: ['projects'],
      description: 'Analyzes multiple conversations in a single request.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        analysisPercentage: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Required. Percentage of selected conversation to analyze, between [0, 100].',
            ),
          ),
        ),
        annotatorSelector: v.optional(GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Filter used to select the subset of conversations to analyze.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV1ParentConversationsIngest: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/conversations:ingest',
      tags: ['projects'],
      description:
        "Imports conversations and processes them according to the user's configuration.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        conversationConfig: v.optional(
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema,
        ),
        gcsSource: v.optional(
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema,
        ),
        transcriptObjectConfig: v.optional(
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema,
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV1ParentConversationsUpload: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/conversations:upload',
      tags: ['projects'],
      description:
        'Create a longrunning conversation upload operation. This method differs from CreateConversation by allowing audio transcription and optional DLP redaction.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        conversation: v.optional(GoogleCloudContactcenterinsightsV1ConversationSchema),
        conversationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
            ),
          ),
        ),
        redactionConfig: v.optional(GoogleCloudContactcenterinsightsV1RedactionConfigSchema),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV1ParentInsightsdataExport: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/insightsdata:export',
      tags: ['projects'],
      description: 'Export insights data to a destination defined in the request body.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        bigQueryDestination: v.optional(
          GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema,
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
            ),
          ),
        ),
        kmsKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
            ),
          ),
        ),
        writeDisposition: v.optional(
          v.pipe(
            v.picklist(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_TRUNCATE', 'WRITE_APPEND']),
            v.description('Options for what to do if the destination table already exists.'),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentIssueModels: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/issueModels',
      tags: ['projects'],
      description: 'Lists issue models.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema),
  postV1ParentIssueModels: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/issueModels',
      tags: ['projects'],
      description: 'Creates an issue model.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which this issue model was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('The representative name for the issue model.')),
        ),
        inputDataConfig: v.optional(
          GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema,
        ),
        issueCount: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Number of issues in this issue model.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'UNDEPLOYED',
              'DEPLOYING',
              'DEPLOYED',
              'UNDEPLOYING',
              'DELETING',
            ]),
            v.description('Output only. State of the model.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        trainingStats: v.optional(GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The most recent time at which the issue model was updated.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentIssues: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/issues',
      tags: ['projects'],
      description: 'Lists issues.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema),
  getV1ParentPhraseMatchers: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/phraseMatchers',
      tags: ['projects'],
      description: 'Lists phrase matchers.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema),
  postV1ParentPhraseMatchers: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/phraseMatchers',
      tags: ['projects'],
      description: 'Creates a phrase matcher.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        activationUpdateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The most recent time at which the activation status was updated.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        active: v.optional(
          v.pipe(v.boolean(), v.description('Applies the phrase matcher only when it is active.')),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('The human-readable name of the phrase matcher.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The resource name of the phrase matcher. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
            ),
          ),
        ),
        phraseMatchRuleGroups: v.optional(
          v.pipe(
            v.array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema),
            v.description('A list of phase match rule groups that are included in this matcher.'),
          ),
        ),
        revisionCreateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The timestamp of when the revision was created. It is also the create time when a new matcher is added.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        revisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Immutable. The revision ID of the phrase matcher. A new revision is committed whenever the matcher is changed, except when it is activated or deactivated. A server generated random ID will be used. Example: locations/global/phraseMatchers/my-first-matcher@1234567',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        roleMatch: v.optional(
          v.pipe(
            v.picklist([
              'ROLE_UNSPECIFIED',
              'HUMAN_AGENT',
              'AUTOMATED_AGENT',
              'END_USER',
              'ANY_AGENT',
            ]),
            v.description(
              'The role whose utterances the phrase matcher should be matched against. If the role is ROLE_UNSPECIFIED it will be matched against any utterances in the transcript.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['PHRASE_MATCHER_TYPE_UNSPECIFIED', 'ALL_OF', 'ANY_OF']),
            v.description('Required. The type of this phrase matcher.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The most recent time at which the phrase matcher was updated.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        versionTag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The customized version tag to use for the phrase matcher. If not specified, it will default to `revision_id`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema),
  getV1ParentViews: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/views',
      tags: ['projects'],
      description: 'Lists views.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListViewsResponseSchema),
  postV1ParentViews: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/views',
      tags: ['projects'],
      description: 'Creates a view.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time at which this view was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('The human-readable display name of the view.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. The resource name of the view. Format: projects/{project}/locations/{location}/views/{view}',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The most recent time at which the view was updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('String with specific view properties, must be non-empty.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ViewSchema),
}
