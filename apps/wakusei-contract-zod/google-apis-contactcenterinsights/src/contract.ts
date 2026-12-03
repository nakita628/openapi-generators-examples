import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        issueModel: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        location: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        view: z.enum(['CONVERSATION_VIEW_UNSPECIFIED', 'FULL', 'BASIC']).exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which this view was created.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The human-readable display name of the view.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The most recent time at which the view was updated.',
            readOnly: true,
          })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'String with specific view properties, must be non-empty.' })
          .exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        analysisResult: GoogleCloudContactcenterinsightsV1AnalysisResultSchema.exactOptional(),
        annotatorSelector:
          GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. The time at which the analysis was created, which occurs when the long-running operation completes.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. The resource name of the analysis. Format: projects/{project}/locations/{location}/conversations/{conversation}/analyses/{analysis}',
          })
          .exactOptional(),
        requestTime: z
          .string()
          .meta({
            description: 'Output only. The time at which the analysis was requested.',
            readOnly: true,
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z.enum(['CONVERSATION_VIEW_UNSPECIFIED', 'FULL', 'BASIC']).exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        conversationId: z.string().exactOptional(),
        agentId: z
          .string()
          .meta({
            description:
              'An opaque, user-specified string representing the human agent who handled the conversation.',
          })
          .exactOptional(),
        callMetadata:
          GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema.exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which the conversation was created.',
            readOnly: true,
          })
          .exactOptional(),
        dataSource: GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema.exactOptional(),
        dialogflowIntents: z
          .record(z.string(), GoogleCloudContactcenterinsightsV1DialogflowIntentSchema)
          .meta({
            description:
              'Output only. All the matched Dialogflow intents in the call. The key corresponds to a Dialogflow intent, format: projects/{project}/agent/{agent}/intents/{intent}',
            readOnly: true,
          })
          .exactOptional(),
        duration: z
          .string()
          .meta({ description: 'Output only. The duration of the conversation.', readOnly: true })
          .exactOptional(),
        expireTime: z
          .string()
          .meta({
            description:
              'The time at which this conversation should expire. After this time, the conversation data and any associated analyses will be deleted.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A map for the user to specify any custom fields. A maximum of 20 labels per conversation is allowed, with a maximum of 256 characters per entry.',
          })
          .exactOptional(),
        languageCode: z
          .string()
          .meta({ description: 'A user-specified language code for the conversation.' })
          .exactOptional(),
        latestAnalysis: GoogleCloudContactcenterinsightsV1AnalysisSchema.exactOptional(),
        medium: z
          .enum(['MEDIUM_UNSPECIFIED', 'PHONE_CALL', 'CHAT'])
          .meta({
            description:
              'Immutable. The conversation medium, if unspecified will default to PHONE_CALL.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. The resource name of the conversation. Format: projects/{project}/locations/{location}/conversations/{conversation}',
          })
          .exactOptional(),
        obfuscatedUserId: z
          .string()
          .meta({ description: 'Obfuscated user ID which the customer sent to us.' })
          .exactOptional(),
        runtimeAnnotations: z
          .array(GoogleCloudContactcenterinsightsV1RuntimeAnnotationSchema)
          .meta({
            description:
              'Output only. The annotations that were generated during the customer and agent interaction.',
            readOnly: true,
          })
          .exactOptional(),
        startTime: z
          .string()
          .meta({ description: 'The time at which the conversation started.' })
          .exactOptional(),
        transcript: GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema.exactOptional(),
        ttl: z
          .string()
          .meta({
            description:
              'Input only. The TTL for this resource. If specified, then this TTL will be used to calculate the expire time.',
          })
          .exactOptional(),
        turnCount: z
          .int32()
          .meta({
            description: 'Output only. The number of turns in the conversation.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The most recent time at which the conversation was updated.',
            readOnly: true,
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        analysisPercentage: z
          .float32()
          .meta({
            description:
              'Required. Percentage of selected conversation to analyze, between [0, 100].',
          })
          .exactOptional(),
        annotatorSelector:
          GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.exactOptional(),
        filter: z
          .string()
          .meta({
            description: 'Required. Filter used to select the subset of conversations to analyze.',
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        conversationConfig:
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema.exactOptional(),
        gcsSource:
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema.exactOptional(),
        transcriptObjectConfig:
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema.exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        conversation: GoogleCloudContactcenterinsightsV1ConversationSchema.exactOptional(),
        conversationId: z
          .string()
          .meta({
            description:
              "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
          })
          .exactOptional(),
        redactionConfig: GoogleCloudContactcenterinsightsV1RedactionConfigSchema.exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        bigQueryDestination:
          GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema.exactOptional(),
        filter: z
          .string()
          .meta({
            description:
              'A filter to reduce results to a specific subset. Useful for exporting conversations with specific properties.',
          })
          .exactOptional(),
        kmsKey: z
          .string()
          .meta({
            description:
              'A fully qualified KMS key name for BigQuery tables protected by CMEK. Format: projects/{project}/locations/{location}/keyRings/{keyring}/cryptoKeys/{key}/cryptoKeyVersions/{version}',
          })
          .exactOptional(),
        writeDisposition: z
          .enum(['WRITE_DISPOSITION_UNSPECIFIED', 'WRITE_TRUNCATE', 'WRITE_APPEND'])
          .meta({ description: 'Options for what to do if the destination table already exists.' })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which this issue model was created.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The representative name for the issue model.' })
          .exactOptional(),
        inputDataConfig:
          GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema.exactOptional(),
        issueCount: z
          .string()
          .meta({
            description: 'Output only. Number of issues in this issue model.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. The resource name of the issue model. Format: projects/{project}/locations/{location}/issueModels/{issue_model}',
          })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'UNDEPLOYED',
            'DEPLOYING',
            'DEPLOYED',
            'UNDEPLOYING',
            'DELETING',
          ])
          .meta({ description: 'Output only. State of the model.', readOnly: true })
          .exactOptional(),
        trainingStats: GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema.exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The most recent time at which the issue model was updated.',
            readOnly: true,
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        activationUpdateTime: z
          .string()
          .meta({
            description:
              'Output only. The most recent time at which the activation status was updated.',
            readOnly: true,
          })
          .exactOptional(),
        active: z
          .boolean()
          .meta({ description: 'Applies the phrase matcher only when it is active.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The human-readable name of the phrase matcher.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the phrase matcher. Format: projects/{project}/locations/{location}/phraseMatchers/{phrase_matcher}',
          })
          .exactOptional(),
        phraseMatchRuleGroups: z
          .array(GoogleCloudContactcenterinsightsV1PhraseMatchRuleGroupSchema)
          .meta({
            description: 'A list of phase match rule groups that are included in this matcher.',
          })
          .exactOptional(),
        revisionCreateTime: z
          .string()
          .meta({
            description:
              'Output only. The timestamp of when the revision was created. It is also the create time when a new matcher is added.',
            readOnly: true,
          })
          .exactOptional(),
        revisionId: z
          .string()
          .meta({
            description:
              'Output only. Immutable. The revision ID of the phrase matcher. A new revision is committed whenever the matcher is changed, except when it is activated or deactivated. A server generated random ID will be used. Example: locations/global/phraseMatchers/my-first-matcher@1234567',
            readOnly: true,
          })
          .exactOptional(),
        roleMatch: z
          .enum(['ROLE_UNSPECIFIED', 'HUMAN_AGENT', 'AUTOMATED_AGENT', 'END_USER', 'ANY_AGENT'])
          .meta({
            description:
              'The role whose utterances the phrase matcher should be matched against. If the role is ROLE_UNSPECIFIED it will be matched against any utterances in the transcript.',
          })
          .exactOptional(),
        type: z
          .enum(['PHRASE_MATCHER_TYPE_UNSPECIFIED', 'ALL_OF', 'ANY_OF'])
          .meta({ description: 'Required. The type of this phrase matcher.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Output only. The most recent time at which the phrase matcher was updated.',
            readOnly: true,
          })
          .exactOptional(),
        versionTag: z
          .string()
          .meta({
            description:
              'The customized version tag to use for the phrase matcher. If not specified, it will default to `revision_id`.',
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which this view was created.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The human-readable display name of the view.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. The resource name of the view. Format: projects/{project}/locations/{location}/views/{view}',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The most recent time at which the view was updated.',
            readOnly: true,
          })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'String with specific view properties, must be non-empty.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ViewSchema),
}
