import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getV1AgentSettingsThinkModels: t.procedure
    .output(Schema.toStandardSchemaV1(AgentThinkModelsV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListAgentConfigurationsV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          config: Schema.String.annotate({
            description: 'A valid JSON string representing the agent block of a Settings message',
          }),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
            }),
          ),
          api_version: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'API version. Defaults to 1' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAgentConfigurationV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, agent_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentConfigurationV1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          agent_id: Schema.String,
          metadata: Schema.Record(Schema.String, Schema.String).annotate({
            description:
              'A map of string key-value pairs to associate with this agent configuration',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentConfigurationV1Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, agent_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAgentConfigurationV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentVariables: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListAgentVariablesV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdAgentVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          key: Schema.String.annotate({
            description: 'The variable name, following the DG_<VARIABLE_NAME> format',
          }),
          value: Schema.Unknown.annotate({
            description:
              'The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array)',
          }),
          api_version: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'API version. Defaults to 1' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentVariableV1Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, variable_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentVariableV1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, variable_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAgentVariableV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectIdAgentVariablesVariableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          variable_id: Schema.String,
          value: Schema.Unknown.annotate({ description: 'The new value to substitute' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentVariableV1Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Listen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(Schema.String),
          callback_method: V1ListenPostParametersCallbackMethodSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('POST')),
          ),
          extra: Schema.optionalKey(V1ListenPostParametersExtraSchema),
          sentiment: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          summarize: Schema.optionalKey(V1ListenPostParametersSummarizeSchema),
          tag: Schema.optionalKey(V1ListenPostParametersTagSchema),
          topics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          custom_topic: Schema.optionalKey(V1ListenPostParametersCustomTopicSchema),
          custom_topic_mode: V1ListenPostParametersCustomTopicModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('extended')),
          ),
          intents: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          custom_intent: Schema.optionalKey(V1ListenPostParametersCustomIntentSchema),
          custom_intent_mode: V1ListenPostParametersCustomIntentModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('extended')),
          ),
          detect_entities: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          detect_language: Schema.optionalKey(V1ListenPostParametersDetectLanguageSchema),
          diarize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          diarize_model: Schema.optionalKey(V1ListenPostParametersDiarizeModelSchema),
          dictation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          encoding: Schema.optionalKey(V1ListenPostParametersEncodingSchema),
          filler_words: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          keyterm: Schema.optionalKey(Schema.Array(Schema.String)),
          keywords: Schema.optionalKey(V1ListenPostParametersKeywordsSchema),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          language_hint: Schema.optionalKey(V1ListenPostParametersLanguageHintSchema),
          measurements: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          model: V1ListenPostParametersModelSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('base-general')),
          ),
          multichannel: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          numerals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          paragraphs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          profanity_filter: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          punctuate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          redact: V1ListenPostParametersRedactSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          redact_usage: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          replace: Schema.optionalKey(V1ListenPostParametersReplaceSchema),
          search: Schema.optionalKey(V1ListenPostParametersSearchSchema),
          smart_format: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          utterances: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          utt_split: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.8))),
          version: V1ListenPostParametersVersionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('latest')),
          ),
          mip_opt_out: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListenV1MediaTranscribeResponse200Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Speak: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(Schema.String),
          callback_method: V1SpeakPostParametersCallbackMethodSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('POST')),
          ),
          mip_opt_out: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          tag: Schema.optionalKey(V1SpeakPostParametersTagSchema),
          bit_rate: V1SpeakPostParametersBitRateSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(48000)),
          ),
          container: V1SpeakPostParametersContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('wav')),
          ),
          encoding: V1SpeakPostParametersEncodingSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('mp3')),
          ),
          model: V1SpeakPostParametersModelSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('aura-asteria-en')),
          ),
          sample_rate: V1SpeakPostParametersSampleRateSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed(24000)),
          ),
          speed: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0.7),
            Schema.isLessThanOrEqualTo(1.5),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          text: Schema.String.annotate({
            description: 'The text content to be converted to speech',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpeakV1AudioGenerateResponse200Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Read: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.optionalKey(Schema.String),
          callback_method: V1ReadPostParametersCallbackMethodSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('POST')),
          ),
          sentiment: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          summarize: Schema.optionalKey(V1ReadPostParametersSummarizeSchema),
          tag: Schema.optionalKey(V1ReadPostParametersTagSchema),
          topics: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          custom_topic: Schema.optionalKey(V1ReadPostParametersCustomTopicSchema),
          custom_topic_mode: V1ReadPostParametersCustomTopicModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('extended')),
          ),
          intents: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          custom_intent: Schema.optionalKey(V1ReadPostParametersCustomIntentSchema),
          custom_intent_mode: V1ReadPostParametersCustomIntentModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('extended')),
          ),
          language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          body: ReadV1RequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReadV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure
    .output(Schema.toStandardSchemaV1(ListProjectsV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          page: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProjectV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteProjectV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the project' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateProjectV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdLeave: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LeaveProjectV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          include_outdated: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListModelsV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, model_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetModelV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_outdated: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListModelsV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelsModelId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ model_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetModelV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          status: Schema.optionalKey(V1ProjectsProjectIdKeysGetParametersStatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProjectKeysV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          comment: Schema.String,
          scopes: Schema.Array(Schema.String),
          tags: Schema.optionalKey(Schema.Array(Schema.String)),
          expiration_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          time_to_live_in_seconds: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateKeyV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, key_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProjectKeyV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, key_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteProjectKeyV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListProjectMembersV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, member_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteProjectMemberV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMembersMemberIdScopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, member_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProjectMemberScopesV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsProjectIdMembersMemberIdScopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          member_id: Schema.String,
          scope: Schema.String.annotate({ description: 'A scope to update' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateProjectMemberScopesV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdInvites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListProjectInvitesV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          email: Schema.String.annotate({ description: 'The email address of the invitee' }),
          scope: Schema.String.annotate({ description: 'The scope of the invitee' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateProjectInviteV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdInvitesEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String, email: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DeleteProjectInviteV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          page: Schema.optionalKey(Schema.Number),
          accessor: Schema.optionalKey(Schema.String),
          request_id: Schema.optionalKey(Schema.String),
          deployment: Schema.optionalKey(V1ProjectsProjectIdRequestsGetParametersDeploymentSchema),
          endpoint: Schema.optionalKey(V1ProjectsProjectIdRequestsGetParametersEndpointSchema),
          method: Schema.optionalKey(V1ProjectsProjectIdRequestsGetParametersMethodSchema),
          status: Schema.optionalKey(V1ProjectsProjectIdRequestsGetParametersStatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProjectRequestsV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdRequestsRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, request_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProjectRequestV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          accessor: Schema.optionalKey(Schema.String),
          alternatives: Schema.optionalKey(Schema.Boolean),
          callback_method: Schema.optionalKey(Schema.Boolean),
          callback: Schema.optionalKey(Schema.Boolean),
          channels: Schema.optionalKey(Schema.Boolean),
          custom_intent_mode: Schema.optionalKey(Schema.Boolean),
          custom_intent: Schema.optionalKey(Schema.Boolean),
          custom_topic_mode: Schema.optionalKey(Schema.Boolean),
          custom_topic: Schema.optionalKey(Schema.Boolean),
          deployment: Schema.optionalKey(V1ProjectsProjectIdUsageGetParametersDeploymentSchema),
          detect_entities: Schema.optionalKey(Schema.Boolean),
          detect_language: Schema.optionalKey(Schema.Boolean),
          diarize: Schema.optionalKey(Schema.Boolean),
          dictation: Schema.optionalKey(Schema.Boolean),
          encoding: Schema.optionalKey(Schema.Boolean),
          endpoint: Schema.optionalKey(V1ProjectsProjectIdUsageGetParametersEndpointSchema),
          extra: Schema.optionalKey(Schema.Boolean),
          filler_words: Schema.optionalKey(Schema.Boolean),
          intents: Schema.optionalKey(Schema.Boolean),
          keyterm: Schema.optionalKey(Schema.Boolean),
          keywords: Schema.optionalKey(Schema.Boolean),
          language: Schema.optionalKey(Schema.Boolean),
          measurements: Schema.optionalKey(Schema.Boolean),
          method: Schema.optionalKey(V1ProjectsProjectIdUsageGetParametersMethodSchema),
          model: Schema.optionalKey(Schema.String),
          multichannel: Schema.optionalKey(Schema.Boolean),
          numerals: Schema.optionalKey(Schema.Boolean),
          paragraphs: Schema.optionalKey(Schema.Boolean),
          profanity_filter: Schema.optionalKey(Schema.Boolean),
          punctuate: Schema.optionalKey(Schema.Boolean),
          redact: Schema.optionalKey(Schema.Boolean),
          replace: Schema.optionalKey(Schema.Boolean),
          sample_rate: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.Boolean),
          sentiment: Schema.optionalKey(Schema.Boolean),
          smart_format: Schema.optionalKey(Schema.Boolean),
          summarize: Schema.optionalKey(Schema.Boolean),
          tag: Schema.optionalKey(Schema.String),
          topics: Schema.optionalKey(Schema.Boolean),
          utt_split: Schema.optionalKey(Schema.Boolean),
          utterances: Schema.optionalKey(Schema.Boolean),
          version: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsageFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageFieldsV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdUsageBreakdown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          grouping: Schema.optionalKey(
            V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema,
          ),
          accessor: Schema.optionalKey(Schema.String),
          alternatives: Schema.optionalKey(Schema.Boolean),
          callback_method: Schema.optionalKey(Schema.Boolean),
          callback: Schema.optionalKey(Schema.Boolean),
          channels: Schema.optionalKey(Schema.Boolean),
          custom_intent_mode: Schema.optionalKey(Schema.Boolean),
          custom_intent: Schema.optionalKey(Schema.Boolean),
          custom_topic_mode: Schema.optionalKey(Schema.Boolean),
          custom_topic: Schema.optionalKey(Schema.Boolean),
          deployment: Schema.optionalKey(
            V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema,
          ),
          detect_entities: Schema.optionalKey(Schema.Boolean),
          detect_language: Schema.optionalKey(Schema.Boolean),
          diarize: Schema.optionalKey(Schema.Boolean),
          dictation: Schema.optionalKey(Schema.Boolean),
          encoding: Schema.optionalKey(Schema.Boolean),
          endpoint: Schema.optionalKey(
            V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema,
          ),
          extra: Schema.optionalKey(Schema.Boolean),
          filler_words: Schema.optionalKey(Schema.Boolean),
          intents: Schema.optionalKey(Schema.Boolean),
          keyterm: Schema.optionalKey(Schema.Boolean),
          keywords: Schema.optionalKey(Schema.Boolean),
          language: Schema.optionalKey(Schema.Boolean),
          measurements: Schema.optionalKey(Schema.Boolean),
          method: Schema.optionalKey(V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema),
          model: Schema.optionalKey(Schema.String),
          multichannel: Schema.optionalKey(Schema.Boolean),
          numerals: Schema.optionalKey(Schema.Boolean),
          paragraphs: Schema.optionalKey(Schema.Boolean),
          profanity_filter: Schema.optionalKey(Schema.Boolean),
          punctuate: Schema.optionalKey(Schema.Boolean),
          redact: Schema.optionalKey(Schema.Boolean),
          replace: Schema.optionalKey(Schema.Boolean),
          sample_rate: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.Boolean),
          sentiment: Schema.optionalKey(Schema.Boolean),
          smart_format: Schema.optionalKey(Schema.Boolean),
          summarize: Schema.optionalKey(Schema.Boolean),
          tag: Schema.optionalKey(Schema.String),
          topics: Schema.optionalKey(Schema.Boolean),
          utt_split: Schema.optionalKey(Schema.Boolean),
          utterances: Schema.optionalKey(Schema.Boolean),
          version: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageBreakdownV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBalances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListProjectBalancesV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBalancesBalanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, balance_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProjectBalanceV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBillingBreakdown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          accessor: Schema.optionalKey(Schema.String),
          deployment: Schema.optionalKey(
            V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema,
          ),
          tag: Schema.optionalKey(Schema.String),
          line_item: Schema.optionalKey(Schema.String),
          grouping: Schema.optionalKey(
            Schema.Array(V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingBreakdownV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdBillingFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBillingFieldsV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdPurchases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProjectPurchasesV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdSelfHostedDistributionCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListProjectDistributionCredentialsV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdSelfHostedDistributionCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          scopes: Schema.Array(
            V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
          ).pipe(Schema.withDecodingDefault(Effect.succeed(['self-hosted:products']))),
          provider:
            V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema.pipe(
              Schema.withDecodingDefault(Effect.succeed('quay')),
            ),
          comment: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional comment about the credentials' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateProjectDistributionCredentialsV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, distribution_credentials_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProjectDistributionCredentialsV1ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String, distribution_credentials_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetProjectDistributionCredentialsV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AuthGrant: t.procedure
    .input(Schema.toStandardSchemaV1(GrantV1RequestSchema))
    .output(Schema.toStandardSchemaV1(GrantV1ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
