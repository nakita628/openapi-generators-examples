import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AgentConfigurationV1Schema,
  AgentThinkModelsV1ResponseSchema,
  AgentVariableV1Schema,
  BillingBreakdownV1ResponseSchema,
  CreateAgentConfigurationV1ResponseSchema,
  CreateKeyV1ResponseSchema,
  CreateProjectDistributionCredentialsV1ResponseSchema,
  CreateProjectInviteV1ResponseSchema,
  DeleteAgentConfigurationV1ResponseSchema,
  DeleteAgentVariableV1ResponseSchema,
  DeleteProjectInviteV1ResponseSchema,
  DeleteProjectKeyV1ResponseSchema,
  DeleteProjectMemberV1ResponseSchema,
  DeleteProjectV1ResponseSchema,
  GetModelV1ResponseSchema,
  GetProjectBalanceV1ResponseSchema,
  GetProjectDistributionCredentialsV1ResponseSchema,
  GetProjectKeyV1ResponseSchema,
  GetProjectRequestV1ResponseSchema,
  GetProjectV1ResponseSchema,
  GrantV1RequestSchema,
  GrantV1ResponseSchema,
  LeaveProjectV1ResponseSchema,
  ListAgentConfigurationsV1ResponseSchema,
  ListAgentVariablesV1ResponseSchema,
  ListBillingFieldsV1ResponseSchema,
  ListModelsV1ResponseSchema,
  ListProjectBalancesV1ResponseSchema,
  ListProjectDistributionCredentialsV1ResponseSchema,
  ListProjectInvitesV1ResponseSchema,
  ListProjectKeysV1ResponseSchema,
  ListProjectMemberScopesV1ResponseSchema,
  ListProjectMembersV1ResponseSchema,
  ListProjectPurchasesV1ResponseSchema,
  ListProjectRequestsV1ResponseSchema,
  ListProjectsV1ResponseSchema,
  ListenV1MediaTranscribeResponse200Schema,
  ReadV1RequestSchema,
  ReadV1ResponseSchema,
  SpeakV1AudioGenerateResponse200Schema,
  UpdateProjectMemberScopesV1ResponseSchema,
  UpdateProjectV1ResponseSchema,
  UsageBreakdownV1ResponseSchema,
  UsageFieldsV1ResponseSchema,
  UsageV1ResponseSchema,
  V1ListenPostParametersCallbackMethodSchema,
  V1ListenPostParametersCustomIntentModeSchema,
  V1ListenPostParametersCustomIntentSchema,
  V1ListenPostParametersCustomTopicModeSchema,
  V1ListenPostParametersCustomTopicSchema,
  V1ListenPostParametersDetectLanguageSchema,
  V1ListenPostParametersDiarizeModelSchema,
  V1ListenPostParametersEncodingSchema,
  V1ListenPostParametersExtraSchema,
  V1ListenPostParametersKeywordsSchema,
  V1ListenPostParametersLanguageHintSchema,
  V1ListenPostParametersModelSchema,
  V1ListenPostParametersRedactSchema,
  V1ListenPostParametersReplaceSchema,
  V1ListenPostParametersSearchSchema,
  V1ListenPostParametersSummarizeSchema,
  V1ListenPostParametersTagSchema,
  V1ListenPostParametersVersionSchema,
  V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema,
  V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema,
  V1ProjectsProjectIdKeysGetParametersStatusSchema,
  V1ProjectsProjectIdRequestsGetParametersDeploymentSchema,
  V1ProjectsProjectIdRequestsGetParametersEndpointSchema,
  V1ProjectsProjectIdRequestsGetParametersMethodSchema,
  V1ProjectsProjectIdRequestsGetParametersStatusSchema,
  V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema,
  V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema,
  V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema,
  V1ProjectsProjectIdUsageGetParametersDeploymentSchema,
  V1ProjectsProjectIdUsageGetParametersEndpointSchema,
  V1ProjectsProjectIdUsageGetParametersMethodSchema,
  V1ReadPostParametersCallbackMethodSchema,
  V1ReadPostParametersCustomIntentModeSchema,
  V1ReadPostParametersCustomIntentSchema,
  V1ReadPostParametersCustomTopicModeSchema,
  V1ReadPostParametersCustomTopicSchema,
  V1ReadPostParametersSummarizeSchema,
  V1ReadPostParametersTagSchema,
  V1SpeakPostParametersBitRateSchema,
  V1SpeakPostParametersCallbackMethodSchema,
  V1SpeakPostParametersContainerSchema,
  V1SpeakPostParametersEncodingSchema,
  V1SpeakPostParametersModelSchema,
  V1SpeakPostParametersSampleRateSchema,
  V1SpeakPostParametersTagSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AgentSettingsThinkModels: t.procedure.output(AgentThinkModelsV1ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectsProjectIdAgents: t.procedure
    .input(z.object({ project_id: z.string() }))
    .output(ListAgentConfigurationsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdAgents: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        config: z
          .string()
          .meta({
            description: 'A valid JSON string representing the agent block of a Settings message',
          }),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
          })
          .exactOptional(),
        api_version: z
          .int()
          .default(1)
          .meta({ description: 'API version. Defaults to 1' })
          .exactOptional(),
      }),
    )
    .output(CreateAgentConfigurationV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(z.object({ project_id: z.string(), agent_id: z.string() }))
    .output(AgentConfigurationV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        agent_id: z.string(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A map of string key-value pairs to associate with this agent configuration',
          }),
      }),
    )
    .output(AgentConfigurationV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(z.object({ project_id: z.string(), agent_id: z.string() }))
    .output(DeleteAgentConfigurationV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentVariables: t.procedure
    .input(z.object({ project_id: z.string() }))
    .output(ListAgentVariablesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdAgentVariables: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        key: z
          .string()
          .meta({ description: 'The variable name, following the DG_<VARIABLE_NAME> format' }),
        value: z
          .any()
          .meta({
            description:
              'The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array)',
          }),
        api_version: z
          .int()
          .default(1)
          .meta({ description: 'API version. Defaults to 1' })
          .exactOptional(),
      }),
    )
    .output(AgentVariableV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(z.object({ project_id: z.string(), variable_id: z.string() }))
    .output(AgentVariableV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(z.object({ project_id: z.string(), variable_id: z.string() }))
    .output(DeleteAgentVariableV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        variable_id: z.string(),
        value: z.any().meta({ description: 'The new value to substitute' }),
      }),
    )
    .output(AgentVariableV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Listen: t.procedure
    .input(
      z.object({
        callback: z.string().exactOptional(),
        callback_method: V1ListenPostParametersCallbackMethodSchema.default('POST').exactOptional(),
        extra: V1ListenPostParametersExtraSchema.exactOptional(),
        sentiment: z.boolean().default(false).exactOptional(),
        summarize: V1ListenPostParametersSummarizeSchema.exactOptional(),
        tag: V1ListenPostParametersTagSchema.exactOptional(),
        topics: z.boolean().default(false).exactOptional(),
        custom_topic: V1ListenPostParametersCustomTopicSchema.exactOptional(),
        custom_topic_mode:
          V1ListenPostParametersCustomTopicModeSchema.default('extended').exactOptional(),
        intents: z.boolean().default(false).exactOptional(),
        custom_intent: V1ListenPostParametersCustomIntentSchema.exactOptional(),
        custom_intent_mode:
          V1ListenPostParametersCustomIntentModeSchema.default('extended').exactOptional(),
        detect_entities: z.boolean().default(false).exactOptional(),
        detect_language: V1ListenPostParametersDetectLanguageSchema.exactOptional(),
        diarize: z.boolean().default(false).exactOptional(),
        diarize_model: V1ListenPostParametersDiarizeModelSchema.exactOptional(),
        dictation: z.boolean().default(false).exactOptional(),
        encoding: V1ListenPostParametersEncodingSchema.exactOptional(),
        filler_words: z.boolean().default(false).exactOptional(),
        keyterm: z.array(z.string()).exactOptional(),
        keywords: V1ListenPostParametersKeywordsSchema.exactOptional(),
        language: z.string().default('en').exactOptional(),
        language_hint: V1ListenPostParametersLanguageHintSchema.exactOptional(),
        measurements: z.boolean().default(false).exactOptional(),
        model: V1ListenPostParametersModelSchema.default('base-general').exactOptional(),
        multichannel: z.boolean().default(false).exactOptional(),
        numerals: z.boolean().default(false).exactOptional(),
        paragraphs: z.boolean().default(false).exactOptional(),
        profanity_filter: z.boolean().default(false).exactOptional(),
        punctuate: z.boolean().default(false).exactOptional(),
        redact: V1ListenPostParametersRedactSchema.default(false).exactOptional(),
        redact_usage: z.boolean().default(false).exactOptional(),
        replace: V1ListenPostParametersReplaceSchema.exactOptional(),
        search: V1ListenPostParametersSearchSchema.exactOptional(),
        smart_format: z.boolean().default(false).exactOptional(),
        utterances: z.boolean().default(false).exactOptional(),
        utt_split: z.number().default(0.8).exactOptional(),
        version: V1ListenPostParametersVersionSchema.default('latest').exactOptional(),
        mip_opt_out: z.boolean().default(false).exactOptional(),
        url: z.url(),
      }),
    )
    .output(ListenV1MediaTranscribeResponse200Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Speak: t.procedure
    .input(
      z.object({
        callback: z.string().exactOptional(),
        callback_method: V1SpeakPostParametersCallbackMethodSchema.default('POST').exactOptional(),
        mip_opt_out: z.boolean().default(false).exactOptional(),
        tag: V1SpeakPostParametersTagSchema.exactOptional(),
        bit_rate: V1SpeakPostParametersBitRateSchema.default(48000).exactOptional(),
        container: V1SpeakPostParametersContainerSchema.default('wav').exactOptional(),
        encoding: V1SpeakPostParametersEncodingSchema.default('mp3').exactOptional(),
        model: V1SpeakPostParametersModelSchema.default('aura-asteria-en').exactOptional(),
        sample_rate: V1SpeakPostParametersSampleRateSchema.default(24000).exactOptional(),
        speed: z.number().min(0.7).max(1.5).default(1).exactOptional(),
        text: z.string().meta({ description: 'The text content to be converted to speech' }),
      }),
    )
    .output(SpeakV1AudioGenerateResponse200Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Read: t.procedure
    .input(
      z.object({
        callback: z.string().exactOptional(),
        callback_method: V1ReadPostParametersCallbackMethodSchema.default('POST').exactOptional(),
        sentiment: z.boolean().default(false).exactOptional(),
        summarize: V1ReadPostParametersSummarizeSchema.exactOptional(),
        tag: V1ReadPostParametersTagSchema.exactOptional(),
        topics: z.boolean().default(false).exactOptional(),
        custom_topic: V1ReadPostParametersCustomTopicSchema.exactOptional(),
        custom_topic_mode:
          V1ReadPostParametersCustomTopicModeSchema.default('extended').exactOptional(),
        intents: z.boolean().default(false).exactOptional(),
        custom_intent: V1ReadPostParametersCustomIntentSchema.exactOptional(),
        custom_intent_mode:
          V1ReadPostParametersCustomIntentModeSchema.default('extended').exactOptional(),
        language: z.string().default('en').exactOptional(),
        body: ReadV1RequestSchema,
      }),
    )
    .output(ReadV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure.output(ListProjectsV1ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        limit: z.number().min(1).max(1000).default(10).exactOptional(),
        page: z.number().exactOptional(),
      }),
    )
    .output(GetProjectV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectId: t.procedure
    .input(z.object({ project_id: z.string() }))
    .output(DeleteProjectV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        name: z.string().meta({ description: 'The name of the project' }).exactOptional(),
      }),
    )
    .output(UpdateProjectV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdLeave: t.procedure
    .input(z.object({ project_id: z.string() }))
    .output(LeaveProjectV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdModels: t.procedure
    .input(z.object({ project_id: z.string(), include_outdated: z.boolean().exactOptional() }))
    .output(ListModelsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdModelsModelId: t.procedure
    .input(z.object({ project_id: z.string(), model_id: z.string() }))
    .output(GetModelV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .input(z.object({ include_outdated: z.boolean().exactOptional() }))
    .output(ListModelsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelsModelId: t.procedure
    .input(z.object({ model_id: z.string() }))
    .output(GetModelV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdKeys: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        status: V1ProjectsProjectIdKeysGetParametersStatusSchema.exactOptional(),
      }),
    )
    .output(ListProjectKeysV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdKeys: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        comment: z.string(),
        scopes: z.array(z.string()),
        tags: z.array(z.string()).exactOptional(),
        expiration_date: z.iso.datetime({ offset: true }).exactOptional(),
        time_to_live_in_seconds: z.number().exactOptional(),
      }),
    )
    .output(CreateKeyV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdKeysKeyId: t.procedure
    .input(z.object({ project_id: z.string(), key_id: z.string() }))
    .output(GetProjectKeyV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdKeysKeyId: t.procedure
    .input(z.object({ project_id: z.string(), key_id: z.string() }))
    .output(DeleteProjectKeyV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMembers: t.procedure
    .input(z.object({ project_id: z.string() }))
    .output(ListProjectMembersV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdMembersMemberId: t.procedure
    .input(z.object({ project_id: z.string(), member_id: z.string() }))
    .output(DeleteProjectMemberV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMembersMemberIdScopes: t.procedure
    .input(z.object({ project_id: z.string(), member_id: z.string() }))
    .output(ListProjectMemberScopesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdMembersMemberIdScopes: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        member_id: z.string(),
        scope: z.string().meta({ description: 'A scope to update' }),
      }),
    )
    .output(UpdateProjectMemberScopesV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdInvites: t.procedure
    .input(z.object({ project_id: z.string() }))
    .output(ListProjectInvitesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdInvites: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        email: z.string().meta({ description: 'The email address of the invitee' }),
        scope: z.string().meta({ description: 'The scope of the invitee' }),
      }),
    )
    .output(CreateProjectInviteV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdInvitesEmail: t.procedure
    .input(z.object({ project_id: z.string(), email: z.string() }))
    .output(DeleteProjectInviteV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdRequests: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.number().min(1).max(1000).default(10).exactOptional(),
        page: z.number().exactOptional(),
        accessor: z.string().exactOptional(),
        request_id: z.string().exactOptional(),
        deployment: V1ProjectsProjectIdRequestsGetParametersDeploymentSchema.exactOptional(),
        endpoint: V1ProjectsProjectIdRequestsGetParametersEndpointSchema.exactOptional(),
        method: V1ProjectsProjectIdRequestsGetParametersMethodSchema.exactOptional(),
        status: V1ProjectsProjectIdRequestsGetParametersStatusSchema.exactOptional(),
      }),
    )
    .output(ListProjectRequestsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdRequestsRequestId: t.procedure
    .input(z.object({ project_id: z.string(), request_id: z.string() }))
    .output(GetProjectRequestV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsage: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        accessor: z.string().exactOptional(),
        alternatives: z.boolean().exactOptional(),
        callback_method: z.boolean().exactOptional(),
        callback: z.boolean().exactOptional(),
        channels: z.boolean().exactOptional(),
        custom_intent_mode: z.boolean().exactOptional(),
        custom_intent: z.boolean().exactOptional(),
        custom_topic_mode: z.boolean().exactOptional(),
        custom_topic: z.boolean().exactOptional(),
        deployment: V1ProjectsProjectIdUsageGetParametersDeploymentSchema.exactOptional(),
        detect_entities: z.boolean().exactOptional(),
        detect_language: z.boolean().exactOptional(),
        diarize: z.boolean().exactOptional(),
        dictation: z.boolean().exactOptional(),
        encoding: z.boolean().exactOptional(),
        endpoint: V1ProjectsProjectIdUsageGetParametersEndpointSchema.exactOptional(),
        extra: z.boolean().exactOptional(),
        filler_words: z.boolean().exactOptional(),
        intents: z.boolean().exactOptional(),
        keyterm: z.boolean().exactOptional(),
        keywords: z.boolean().exactOptional(),
        language: z.boolean().exactOptional(),
        measurements: z.boolean().exactOptional(),
        method: V1ProjectsProjectIdUsageGetParametersMethodSchema.exactOptional(),
        model: z.string().exactOptional(),
        multichannel: z.boolean().exactOptional(),
        numerals: z.boolean().exactOptional(),
        paragraphs: z.boolean().exactOptional(),
        profanity_filter: z.boolean().exactOptional(),
        punctuate: z.boolean().exactOptional(),
        redact: z.boolean().exactOptional(),
        replace: z.boolean().exactOptional(),
        sample_rate: z.boolean().exactOptional(),
        search: z.boolean().exactOptional(),
        sentiment: z.boolean().exactOptional(),
        smart_format: z.boolean().exactOptional(),
        summarize: z.boolean().exactOptional(),
        tag: z.string().exactOptional(),
        topics: z.boolean().exactOptional(),
        utt_split: z.boolean().exactOptional(),
        utterances: z.boolean().exactOptional(),
        version: z.boolean().exactOptional(),
      }),
    )
    .output(UsageV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsageFields: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
      }),
    )
    .output(UsageFieldsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsageBreakdown: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        grouping: V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema.exactOptional(),
        accessor: z.string().exactOptional(),
        alternatives: z.boolean().exactOptional(),
        callback_method: z.boolean().exactOptional(),
        callback: z.boolean().exactOptional(),
        channels: z.boolean().exactOptional(),
        custom_intent_mode: z.boolean().exactOptional(),
        custom_intent: z.boolean().exactOptional(),
        custom_topic_mode: z.boolean().exactOptional(),
        custom_topic: z.boolean().exactOptional(),
        deployment: V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema.exactOptional(),
        detect_entities: z.boolean().exactOptional(),
        detect_language: z.boolean().exactOptional(),
        diarize: z.boolean().exactOptional(),
        dictation: z.boolean().exactOptional(),
        encoding: z.boolean().exactOptional(),
        endpoint: V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema.exactOptional(),
        extra: z.boolean().exactOptional(),
        filler_words: z.boolean().exactOptional(),
        intents: z.boolean().exactOptional(),
        keyterm: z.boolean().exactOptional(),
        keywords: z.boolean().exactOptional(),
        language: z.boolean().exactOptional(),
        measurements: z.boolean().exactOptional(),
        method: V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema.exactOptional(),
        model: z.string().exactOptional(),
        multichannel: z.boolean().exactOptional(),
        numerals: z.boolean().exactOptional(),
        paragraphs: z.boolean().exactOptional(),
        profanity_filter: z.boolean().exactOptional(),
        punctuate: z.boolean().exactOptional(),
        redact: z.boolean().exactOptional(),
        replace: z.boolean().exactOptional(),
        sample_rate: z.boolean().exactOptional(),
        search: z.boolean().exactOptional(),
        sentiment: z.boolean().exactOptional(),
        smart_format: z.boolean().exactOptional(),
        summarize: z.boolean().exactOptional(),
        tag: z.string().exactOptional(),
        topics: z.boolean().exactOptional(),
        utt_split: z.boolean().exactOptional(),
        utterances: z.boolean().exactOptional(),
        version: z.boolean().exactOptional(),
      }),
    )
    .output(UsageBreakdownV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBalances: t.procedure
    .input(z.object({ project_id: z.string() }))
    .output(ListProjectBalancesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBalancesBalanceId: t.procedure
    .input(z.object({ project_id: z.string(), balance_id: z.string() }))
    .output(GetProjectBalanceV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBillingBreakdown: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        accessor: z.string().exactOptional(),
        deployment:
          V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema.exactOptional(),
        tag: z.string().exactOptional(),
        line_item: z.string().exactOptional(),
        grouping: z
          .array(V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema)
          .exactOptional(),
      }),
    )
    .output(BillingBreakdownV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBillingFields: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
      }),
    )
    .output(ListBillingFieldsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdPurchases: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        limit: z.number().min(1).max(1000).default(10).exactOptional(),
      }),
    )
    .output(ListProjectPurchasesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdSelfHostedDistributionCredentials: t.procedure
    .input(z.object({ project_id: z.string() }))
    .output(ListProjectDistributionCredentialsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdSelfHostedDistributionCredentials: t.procedure
    .input(
      z.object({
        project_id: z.string(),
        scopes: z
          .array(
            V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
          )
          .default(['self-hosted:products'])
          .exactOptional(),
        provider:
          V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema.default(
            'quay',
          ).exactOptional(),
        comment: z
          .string()
          .meta({ description: 'Optional comment about the credentials' })
          .exactOptional(),
      }),
    )
    .output(CreateProjectDistributionCredentialsV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: t.procedure
    .input(z.object({ project_id: z.string(), distribution_credentials_id: z.string() }))
    .output(GetProjectDistributionCredentialsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: t.procedure
    .input(z.object({ project_id: z.string(), distribution_credentials_id: z.string() }))
    .output(GetProjectDistributionCredentialsV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthGrant: t.procedure
    .input(GrantV1RequestSchema)
    .output(GrantV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
