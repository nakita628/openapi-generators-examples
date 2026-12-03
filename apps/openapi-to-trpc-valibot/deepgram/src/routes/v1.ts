import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ project_id: v.string() }))
    .output(ListAgentConfigurationsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdAgents: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        config: v.pipe(
          v.string(),
          v.description('A valid JSON string representing the agent block of a Settings message'),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
            ),
          ),
        ),
        api_version: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('API version. Defaults to 1'),
        ),
      }),
    )
    .output(CreateAgentConfigurationV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(v.object({ project_id: v.string(), agent_id: v.string() }))
    .output(AgentConfigurationV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        agent_id: v.string(),
        metadata: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map of string key-value pairs to associate with this agent configuration',
          ),
        ),
      }),
    )
    .output(AgentConfigurationV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(v.object({ project_id: v.string(), agent_id: v.string() }))
    .output(DeleteAgentConfigurationV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentVariables: t.procedure
    .input(v.object({ project_id: v.string() }))
    .output(ListAgentVariablesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdAgentVariables: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        key: v.pipe(
          v.string(),
          v.description('The variable name, following the DG_<VARIABLE_NAME> format'),
        ),
        value: v.pipe(
          v.any(),
          v.description(
            'The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array)',
          ),
        ),
        api_version: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('API version. Defaults to 1'),
        ),
      }),
    )
    .output(AgentVariableV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(v.object({ project_id: v.string(), variable_id: v.string() }))
    .output(AgentVariableV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(v.object({ project_id: v.string(), variable_id: v.string() }))
    .output(DeleteAgentVariableV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        variable_id: v.string(),
        value: v.pipe(v.any(), v.description('The new value to substitute')),
      }),
    )
    .output(AgentVariableV1Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Listen: t.procedure
    .input(
      v.object({
        callback: v.optional(v.string()),
        callback_method: v.optional(V1ListenPostParametersCallbackMethodSchema, 'POST'),
        extra: v.optional(V1ListenPostParametersExtraSchema),
        sentiment: v.optional(v.boolean(), false),
        summarize: v.optional(V1ListenPostParametersSummarizeSchema),
        tag: v.optional(V1ListenPostParametersTagSchema),
        topics: v.optional(v.boolean(), false),
        custom_topic: v.optional(V1ListenPostParametersCustomTopicSchema),
        custom_topic_mode: v.optional(V1ListenPostParametersCustomTopicModeSchema, 'extended'),
        intents: v.optional(v.boolean(), false),
        custom_intent: v.optional(V1ListenPostParametersCustomIntentSchema),
        custom_intent_mode: v.optional(V1ListenPostParametersCustomIntentModeSchema, 'extended'),
        detect_entities: v.optional(v.boolean(), false),
        detect_language: v.optional(V1ListenPostParametersDetectLanguageSchema),
        diarize: v.optional(v.boolean(), false),
        diarize_model: v.optional(V1ListenPostParametersDiarizeModelSchema),
        dictation: v.optional(v.boolean(), false),
        encoding: v.optional(V1ListenPostParametersEncodingSchema),
        filler_words: v.optional(v.boolean(), false),
        keyterm: v.optional(v.array(v.string())),
        keywords: v.optional(V1ListenPostParametersKeywordsSchema),
        language: v.optional(v.string(), 'en'),
        language_hint: v.optional(V1ListenPostParametersLanguageHintSchema),
        measurements: v.optional(v.boolean(), false),
        model: v.optional(V1ListenPostParametersModelSchema, 'base-general'),
        multichannel: v.optional(v.boolean(), false),
        numerals: v.optional(v.boolean(), false),
        paragraphs: v.optional(v.boolean(), false),
        profanity_filter: v.optional(v.boolean(), false),
        punctuate: v.optional(v.boolean(), false),
        redact: v.optional(V1ListenPostParametersRedactSchema, false),
        redact_usage: v.optional(v.boolean(), false),
        replace: v.optional(V1ListenPostParametersReplaceSchema),
        search: v.optional(V1ListenPostParametersSearchSchema),
        smart_format: v.optional(v.boolean(), false),
        utterances: v.optional(v.boolean(), false),
        utt_split: v.optional(v.number(), 0.8),
        version: v.optional(V1ListenPostParametersVersionSchema, 'latest'),
        mip_opt_out: v.optional(v.boolean(), false),
        url: v.pipe(v.string(), v.url()),
      }),
    )
    .output(ListenV1MediaTranscribeResponse200Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Speak: t.procedure
    .input(
      v.object({
        callback: v.optional(v.string()),
        callback_method: v.optional(V1SpeakPostParametersCallbackMethodSchema, 'POST'),
        mip_opt_out: v.optional(v.boolean(), false),
        tag: v.optional(V1SpeakPostParametersTagSchema),
        bit_rate: v.optional(V1SpeakPostParametersBitRateSchema, 48000),
        container: v.optional(V1SpeakPostParametersContainerSchema, 'wav'),
        encoding: v.optional(V1SpeakPostParametersEncodingSchema, 'mp3'),
        model: v.optional(V1SpeakPostParametersModelSchema, 'aura-asteria-en'),
        sample_rate: v.optional(V1SpeakPostParametersSampleRateSchema, 24000),
        speed: v.optional(v.pipe(v.number(), v.minValue(0.7), v.maxValue(1.5)), 1),
        text: v.pipe(v.string(), v.description('The text content to be converted to speech')),
      }),
    )
    .output(SpeakV1AudioGenerateResponse200Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Read: t.procedure
    .input(
      v.object({
        callback: v.optional(v.string()),
        callback_method: v.optional(V1ReadPostParametersCallbackMethodSchema, 'POST'),
        sentiment: v.optional(v.boolean(), false),
        summarize: v.optional(V1ReadPostParametersSummarizeSchema),
        tag: v.optional(V1ReadPostParametersTagSchema),
        topics: v.optional(v.boolean(), false),
        custom_topic: v.optional(V1ReadPostParametersCustomTopicSchema),
        custom_topic_mode: v.optional(V1ReadPostParametersCustomTopicModeSchema, 'extended'),
        intents: v.optional(v.boolean(), false),
        custom_intent: v.optional(V1ReadPostParametersCustomIntentSchema),
        custom_intent_mode: v.optional(V1ReadPostParametersCustomIntentModeSchema, 'extended'),
        language: v.optional(v.string(), 'en'),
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
      v.object({
        project_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(1000)), 10),
        page: v.optional(v.number()),
      }),
    )
    .output(GetProjectV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectId: t.procedure
    .input(v.object({ project_id: v.string() }))
    .output(DeleteProjectV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectId: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name of the project'))),
      }),
    )
    .output(UpdateProjectV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdLeave: t.procedure
    .input(v.object({ project_id: v.string() }))
    .output(LeaveProjectV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdModels: t.procedure
    .input(v.object({ project_id: v.string(), include_outdated: v.optional(v.boolean()) }))
    .output(ListModelsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdModelsModelId: t.procedure
    .input(v.object({ project_id: v.string(), model_id: v.string() }))
    .output(GetModelV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .input(v.partial(v.object({ include_outdated: v.boolean() })))
    .output(ListModelsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelsModelId: t.procedure
    .input(v.object({ model_id: v.string() }))
    .output(GetModelV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdKeys: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        status: v.optional(V1ProjectsProjectIdKeysGetParametersStatusSchema),
      }),
    )
    .output(ListProjectKeysV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdKeys: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        comment: v.string(),
        scopes: v.array(v.string()),
        tags: v.optional(v.array(v.string())),
        expiration_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        time_to_live_in_seconds: v.optional(v.number()),
      }),
    )
    .output(CreateKeyV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdKeysKeyId: t.procedure
    .input(v.object({ project_id: v.string(), key_id: v.string() }))
    .output(GetProjectKeyV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdKeysKeyId: t.procedure
    .input(v.object({ project_id: v.string(), key_id: v.string() }))
    .output(DeleteProjectKeyV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMembers: t.procedure
    .input(v.object({ project_id: v.string() }))
    .output(ListProjectMembersV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdMembersMemberId: t.procedure
    .input(v.object({ project_id: v.string(), member_id: v.string() }))
    .output(DeleteProjectMemberV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMembersMemberIdScopes: t.procedure
    .input(v.object({ project_id: v.string(), member_id: v.string() }))
    .output(ListProjectMemberScopesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdMembersMemberIdScopes: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        member_id: v.string(),
        scope: v.pipe(v.string(), v.description('A scope to update')),
      }),
    )
    .output(UpdateProjectMemberScopesV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdInvites: t.procedure
    .input(v.object({ project_id: v.string() }))
    .output(ListProjectInvitesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdInvites: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        email: v.pipe(v.string(), v.description('The email address of the invitee')),
        scope: v.pipe(v.string(), v.description('The scope of the invitee')),
      }),
    )
    .output(CreateProjectInviteV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdInvitesEmail: t.procedure
    .input(v.object({ project_id: v.string(), email: v.string() }))
    .output(DeleteProjectInviteV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdRequests: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(1000)), 10),
        page: v.optional(v.number()),
        accessor: v.optional(v.string()),
        request_id: v.optional(v.string()),
        deployment: v.optional(V1ProjectsProjectIdRequestsGetParametersDeploymentSchema),
        endpoint: v.optional(V1ProjectsProjectIdRequestsGetParametersEndpointSchema),
        method: v.optional(V1ProjectsProjectIdRequestsGetParametersMethodSchema),
        status: v.optional(V1ProjectsProjectIdRequestsGetParametersStatusSchema),
      }),
    )
    .output(ListProjectRequestsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdRequestsRequestId: t.procedure
    .input(v.object({ project_id: v.string(), request_id: v.string() }))
    .output(GetProjectRequestV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsage: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        accessor: v.optional(v.string()),
        alternatives: v.optional(v.boolean()),
        callback_method: v.optional(v.boolean()),
        callback: v.optional(v.boolean()),
        channels: v.optional(v.boolean()),
        custom_intent_mode: v.optional(v.boolean()),
        custom_intent: v.optional(v.boolean()),
        custom_topic_mode: v.optional(v.boolean()),
        custom_topic: v.optional(v.boolean()),
        deployment: v.optional(V1ProjectsProjectIdUsageGetParametersDeploymentSchema),
        detect_entities: v.optional(v.boolean()),
        detect_language: v.optional(v.boolean()),
        diarize: v.optional(v.boolean()),
        dictation: v.optional(v.boolean()),
        encoding: v.optional(v.boolean()),
        endpoint: v.optional(V1ProjectsProjectIdUsageGetParametersEndpointSchema),
        extra: v.optional(v.boolean()),
        filler_words: v.optional(v.boolean()),
        intents: v.optional(v.boolean()),
        keyterm: v.optional(v.boolean()),
        keywords: v.optional(v.boolean()),
        language: v.optional(v.boolean()),
        measurements: v.optional(v.boolean()),
        method: v.optional(V1ProjectsProjectIdUsageGetParametersMethodSchema),
        model: v.optional(v.string()),
        multichannel: v.optional(v.boolean()),
        numerals: v.optional(v.boolean()),
        paragraphs: v.optional(v.boolean()),
        profanity_filter: v.optional(v.boolean()),
        punctuate: v.optional(v.boolean()),
        redact: v.optional(v.boolean()),
        replace: v.optional(v.boolean()),
        sample_rate: v.optional(v.boolean()),
        search: v.optional(v.boolean()),
        sentiment: v.optional(v.boolean()),
        smart_format: v.optional(v.boolean()),
        summarize: v.optional(v.boolean()),
        tag: v.optional(v.string()),
        topics: v.optional(v.boolean()),
        utt_split: v.optional(v.boolean()),
        utterances: v.optional(v.boolean()),
        version: v.optional(v.boolean()),
      }),
    )
    .output(UsageV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsageFields: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(UsageFieldsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsageBreakdown: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        grouping: v.optional(V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema),
        accessor: v.optional(v.string()),
        alternatives: v.optional(v.boolean()),
        callback_method: v.optional(v.boolean()),
        callback: v.optional(v.boolean()),
        channels: v.optional(v.boolean()),
        custom_intent_mode: v.optional(v.boolean()),
        custom_intent: v.optional(v.boolean()),
        custom_topic_mode: v.optional(v.boolean()),
        custom_topic: v.optional(v.boolean()),
        deployment: v.optional(V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema),
        detect_entities: v.optional(v.boolean()),
        detect_language: v.optional(v.boolean()),
        diarize: v.optional(v.boolean()),
        dictation: v.optional(v.boolean()),
        encoding: v.optional(v.boolean()),
        endpoint: v.optional(V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema),
        extra: v.optional(v.boolean()),
        filler_words: v.optional(v.boolean()),
        intents: v.optional(v.boolean()),
        keyterm: v.optional(v.boolean()),
        keywords: v.optional(v.boolean()),
        language: v.optional(v.boolean()),
        measurements: v.optional(v.boolean()),
        method: v.optional(V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema),
        model: v.optional(v.string()),
        multichannel: v.optional(v.boolean()),
        numerals: v.optional(v.boolean()),
        paragraphs: v.optional(v.boolean()),
        profanity_filter: v.optional(v.boolean()),
        punctuate: v.optional(v.boolean()),
        redact: v.optional(v.boolean()),
        replace: v.optional(v.boolean()),
        sample_rate: v.optional(v.boolean()),
        search: v.optional(v.boolean()),
        sentiment: v.optional(v.boolean()),
        smart_format: v.optional(v.boolean()),
        summarize: v.optional(v.boolean()),
        tag: v.optional(v.string()),
        topics: v.optional(v.boolean()),
        utt_split: v.optional(v.boolean()),
        utterances: v.optional(v.boolean()),
        version: v.optional(v.boolean()),
      }),
    )
    .output(UsageBreakdownV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBalances: t.procedure
    .input(v.object({ project_id: v.string() }))
    .output(ListProjectBalancesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBalancesBalanceId: t.procedure
    .input(v.object({ project_id: v.string(), balance_id: v.string() }))
    .output(GetProjectBalanceV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBillingBreakdown: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        accessor: v.optional(v.string()),
        deployment: v.optional(V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema),
        tag: v.optional(v.string()),
        line_item: v.optional(v.string()),
        grouping: v.optional(
          v.array(V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema),
        ),
      }),
    )
    .output(BillingBreakdownV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBillingFields: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(ListBillingFieldsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdPurchases: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(1000)), 10),
      }),
    )
    .output(ListProjectPurchasesV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdSelfHostedDistributionCredentials: t.procedure
    .input(v.object({ project_id: v.string() }))
    .output(ListProjectDistributionCredentialsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdSelfHostedDistributionCredentials: t.procedure
    .input(
      v.object({
        project_id: v.string(),
        scopes: v.optional(
          v.array(
            V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
          ),
          ['self-hosted:products'],
        ),
        provider: v.optional(
          V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema,
          'quay',
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('Optional comment about the credentials')),
        ),
      }),
    )
    .output(CreateProjectDistributionCredentialsV1ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: t.procedure
    .input(v.object({ project_id: v.string(), distribution_credentials_id: v.string() }))
    .output(GetProjectDistributionCredentialsV1ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: t.procedure
    .input(v.object({ project_id: v.string(), distribution_credentials_id: v.string() }))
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
