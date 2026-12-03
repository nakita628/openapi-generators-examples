import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1IssueModelCalculateIssueModelStats: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        issueModel: z.string(),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1CalculateIssueModelStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationConversationsCalculateStats: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        location: z.string(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1CalculateStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        view: z.enum(['CONVERSATION_VIEW_UNSPECIFIED', 'FULL', 'BASIC']).exactOptional(),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        force: z.boolean().exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(GoogleCloudContactcenterinsightsV1ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDeploy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUndeploy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAnalyses: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListAnalysesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAnalyses: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        analysisResult: GoogleCloudContactcenterinsightsV1AnalysisResultSchema.meta({
          description:
            'Output only. The result of the analysis, which is populated when the analysis finishes.',
          readOnly: true,
        }).exactOptional(),
        annotatorSelector: GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.meta({
          description:
            'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
        }).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentConversations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z.enum(['CONVERSATION_VIEW_UNSPECIFIED', 'FULL', 'BASIC']).exactOptional(),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListConversationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConversations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        conversationId: z.string().exactOptional(),
        agentId: z
          .string()
          .meta({
            description:
              'An opaque, user-specified string representing the human agent who handled the conversation.',
          })
          .exactOptional(),
        callMetadata: GoogleCloudContactcenterinsightsV1ConversationCallMetadataSchema.meta({
          description: 'Call-specific metadata.',
        }).exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time at which the conversation was created.',
            readOnly: true,
          })
          .exactOptional(),
        dataSource: GoogleCloudContactcenterinsightsV1ConversationDataSourceSchema.meta({
          description: 'The source of the audio and transcription for the conversation.',
        }).exactOptional(),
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
        latestAnalysis: GoogleCloudContactcenterinsightsV1AnalysisSchema.meta({
          description: "Output only. The conversation's latest analysis, if one exists.",
          readOnly: true,
        }).exactOptional(),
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
        transcript: GoogleCloudContactcenterinsightsV1ConversationTranscriptSchema.meta({
          description: 'Output only. The conversation transcript.',
          readOnly: true,
        }).exactOptional(),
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
    .output(GoogleCloudContactcenterinsightsV1ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConversationsBulkAnalyze: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        analysisPercentage: z
          .float32()
          .meta({
            description:
              'Required. Percentage of selected conversation to analyze, between [0, 100].',
          })
          .exactOptional(),
        annotatorSelector: GoogleCloudContactcenterinsightsV1AnnotatorSelectorSchema.meta({
          description:
            'To select the annotators to run and the phrase matchers to use (if any). If not specified, all annotators will be run.',
        }).exactOptional(),
        filter: z
          .string()
          .meta({
            description: 'Required. Filter used to select the subset of conversations to analyze.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConversationsIngest: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        conversationConfig:
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestConversationConfigSchema.meta(
            { description: 'Configuration that applies to all conversations.' },
          ).exactOptional(),
        gcsSource: GoogleCloudContactcenterinsightsV1IngestConversationsRequestGcsSourceSchema.meta(
          { description: 'A cloud storage bucket source.' },
        ).exactOptional(),
        transcriptObjectConfig:
          GoogleCloudContactcenterinsightsV1IngestConversationsRequestTranscriptObjectConfigSchema.meta(
            { description: 'Configuration for when `source` contains conversation transcripts.' },
          ).exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentConversationsUpload: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        conversation: GoogleCloudContactcenterinsightsV1ConversationSchema.meta({
          description: 'Required. The conversation resource to create.',
        }).exactOptional(),
        conversationId: z
          .string()
          .meta({
            description:
              "Optional. A unique ID for the new conversation. This ID will become the final component of the conversation's resource name. If no ID is specified, a server-generated ID will be used. This value should be 4-64 characters and must match the regular expression `^[a-z0-9-]{4,64}$`. Valid characters are `a-z-`",
          })
          .exactOptional(),
        redactionConfig: GoogleCloudContactcenterinsightsV1RedactionConfigSchema.meta({
          description:
            'Optional. DLP settings for transcript redaction. Optional, will default to the config specified in Settings.',
        }).exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentInsightsdataExport: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        bigQueryDestination:
          GoogleCloudContactcenterinsightsV1ExportInsightsDataRequestBigQueryDestinationSchema.meta(
            { description: 'Specified if sink is a BigQuery table.' },
          ).exactOptional(),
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
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentIssueModels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListIssueModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentIssueModels: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
        inputDataConfig: GoogleCloudContactcenterinsightsV1IssueModelInputDataConfigSchema.meta({
          description: 'Configs for the input data that used to create the issue model.',
        }).exactOptional(),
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
        trainingStats: GoogleCloudContactcenterinsightsV1IssueModelLabelStatsSchema.meta({
          description:
            "Output only. Immutable. The issue model's label statistics on its training data.",
          readOnly: true,
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The most recent time at which the issue model was updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentIssues: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListIssuesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPhraseMatchers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListPhraseMatchersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPhraseMatchers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(GoogleCloudContactcenterinsightsV1PhraseMatcherSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentViews: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudContactcenterinsightsV1ListViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentViews: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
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
    .output(GoogleCloudContactcenterinsightsV1ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
