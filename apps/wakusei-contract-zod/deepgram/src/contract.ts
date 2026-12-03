import { oc } from '@orpc/contract'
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
  ReadV1ResponseSchema,
  SpeakV1AudioGenerateResponse200Schema,
  SpeakV2AcceptedResponseSchema,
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
  V2SpeakPostParametersBitRateSchema,
  V2SpeakPostParametersCallbackMethodSchema,
  V2SpeakPostParametersContainerSchema,
  V2SpeakPostParametersEncodingSchema,
  V2SpeakPostParametersExpressivitySchema,
  V2SpeakPostParametersPrioritySchema,
  V2SpeakPostParametersSampleRateSchema,
  V2SpeakPostParametersTagSchema,
} from './components'

export const contract = {
  getV1AgentSettingsThinkModels: oc
    .route({
      method: 'GET',
      path: '/v1/agent/settings/think/models',
      tags: ['models'],
      summary: 'List Agent Think Models',
      description: 'Retrieves the available think models that can be used for AI agent processing',
      successDescription: 'List of available think models',
    })
    .output(AgentThinkModelsV1ResponseSchema),
  getV1ProjectsProjectIdAgents: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/agents',
      tags: ['configurations'],
      summary: 'List Agent Configurations',
      description:
        'Returns all agent configurations for the specified project. Configurations are returned in their uninterpolated form—template variable placeholders appear as-is rather than with their substituted values.',
      successDescription: 'A list of agent configurations',
    })
    .input(z.object({ project_id: z.string() }))
    .output(ListAgentConfigurationsV1ResponseSchema),
  postV1ProjectsProjectIdAgents: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project_id}/agents',
      tags: ['configurations'],
      summary: 'Create an Agent Configuration',
      description:
        'Creates a new reusable agent configuration. The `config` field must be a valid JSON string representing the `agent` block of a Settings message. The returned `agent_id` can be passed in place of the full `agent` object in future Settings messages.',
      successDescription: 'Agent configuration created successfully',
    })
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
    .output(CreateAgentConfigurationV1ResponseSchema),
  getV1ProjectsProjectIdAgentsAgentId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/agents/{agent_id}',
      tags: ['configurations'],
      summary: 'Get an Agent Configuration',
      description: 'Returns the specified agent configuration in its uninterpolated form',
      successDescription: 'An agent configuration',
    })
    .input(z.object({ project_id: z.string(), agent_id: z.string() }))
    .output(AgentConfigurationV1Schema),
  putV1ProjectsProjectIdAgentsAgentId: oc
    .route({
      method: 'PUT',
      path: '/v1/projects/{project_id}/agents/{agent_id}',
      tags: ['configurations'],
      summary: 'Update Agent Metadata',
      description:
        'Updates the metadata associated with an agent configuration. The config itself is immutable—to change the configuration, delete the existing agent and create a new one.',
      successDescription: 'Agent configuration updated',
    })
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
    .output(AgentConfigurationV1Schema),
  deleteV1ProjectsProjectIdAgentsAgentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/agents/{agent_id}',
      tags: ['configurations'],
      summary: 'Delete an Agent Configuration',
      description:
        'Deletes the specified agent configuration. Deleting an agent configuration can cause a production outage if your service references this agent UUID. Migrate all active sessions to a new configuration before deleting.',
      successDescription: 'Agent configuration deleted',
    })
    .input(z.object({ project_id: z.string(), agent_id: z.string() }))
    .output(DeleteAgentConfigurationV1ResponseSchema),
  getV1ProjectsProjectIdAgentVariables: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/agent-variables',
      tags: ['variables'],
      summary: 'List Agent Variables',
      description: 'Returns all template variables for the specified project',
      successDescription: 'A list of agent variables',
    })
    .input(z.object({ project_id: z.string() }))
    .output(ListAgentVariablesV1ResponseSchema),
  postV1ProjectsProjectIdAgentVariables: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project_id}/agent-variables',
      tags: ['variables'],
      summary: 'Create an Agent Variable',
      description:
        'Creates a new template variable. Variables follow the `DG_<VARIABLE_NAME>` naming format and can substitute any JSON value in an agent configuration.',
      successDescription: 'Agent variable created successfully',
    })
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
    .output(AgentVariableV1Schema),
  getV1ProjectsProjectIdAgentVariablesVariableId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/agent-variables/{variable_id}',
      tags: ['variables'],
      summary: 'Get an Agent Variable',
      description: 'Returns the specified template variable',
      successDescription: 'An agent variable',
    })
    .input(z.object({ project_id: z.string(), variable_id: z.string() }))
    .output(AgentVariableV1Schema),
  deleteV1ProjectsProjectIdAgentVariablesVariableId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/agent-variables/{variable_id}',
      tags: ['variables'],
      summary: 'Delete an Agent Variable',
      description: 'Deletes the specified template variable',
      successDescription: 'Agent variable deleted',
    })
    .input(z.object({ project_id: z.string(), variable_id: z.string() }))
    .output(DeleteAgentVariableV1ResponseSchema),
  patchV1ProjectsProjectIdAgentVariablesVariableId: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{project_id}/agent-variables/{variable_id}',
      tags: ['variables'],
      summary: 'Update an Agent Variable',
      description: 'Updates the value of an existing template variable',
      successDescription: 'Agent variable updated',
    })
    .input(
      z.object({
        project_id: z.string(),
        variable_id: z.string(),
        value: z.any().meta({ description: 'The new value to substitute' }),
      }),
    )
    .output(AgentVariableV1Schema),
  postV1Listen: oc
    .route({
      method: 'POST',
      path: '/v1/listen',
      tags: ['media'],
      summary: 'Transcribe and analyze pre-recorded audio and video',
      description: "Transcribe audio and video using Deepgram's speech-to-text REST API",
      successDescription:
        'Returns either transcription results, or a request_id when using a callback.',
    })
    .input(
      z.object({
        callback: z.string().exactOptional(),
        callback_method: V1ListenPostParametersCallbackMethodSchema.default('POST').exactOptional(),
        extra: V1ListenPostParametersExtraSchema.exactOptional(),
        sentiment: z.stringbool().default(false).exactOptional(),
        summarize: V1ListenPostParametersSummarizeSchema.exactOptional(),
        tag: V1ListenPostParametersTagSchema.exactOptional(),
        topics: z.stringbool().default(false).exactOptional(),
        custom_topic: V1ListenPostParametersCustomTopicSchema.exactOptional(),
        custom_topic_mode:
          V1ListenPostParametersCustomTopicModeSchema.default('extended').exactOptional(),
        intents: z.stringbool().default(false).exactOptional(),
        custom_intent: V1ListenPostParametersCustomIntentSchema.exactOptional(),
        custom_intent_mode:
          V1ListenPostParametersCustomIntentModeSchema.default('extended').exactOptional(),
        detect_entities: z.stringbool().default(false).exactOptional(),
        detect_language: V1ListenPostParametersDetectLanguageSchema.exactOptional(),
        diarize: z.stringbool().default(false).exactOptional(),
        diarize_model: V1ListenPostParametersDiarizeModelSchema.exactOptional(),
        dictation: z.stringbool().default(false).exactOptional(),
        encoding: V1ListenPostParametersEncodingSchema.exactOptional(),
        filler_words: z.stringbool().default(false).exactOptional(),
        keyterm: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        keywords: V1ListenPostParametersKeywordsSchema.exactOptional(),
        language: z.string().default('en').exactOptional(),
        language_hint: V1ListenPostParametersLanguageHintSchema.exactOptional(),
        measurements: z.stringbool().default(false).exactOptional(),
        model: V1ListenPostParametersModelSchema.default('base-general').exactOptional(),
        multichannel: z.stringbool().default(false).exactOptional(),
        numerals: z.stringbool().default(false).exactOptional(),
        paragraphs: z.stringbool().default(false).exactOptional(),
        profanity_filter: z.stringbool().default(false).exactOptional(),
        punctuate: z.stringbool().default(false).exactOptional(),
        redact: V1ListenPostParametersRedactSchema.default(false).exactOptional(),
        redact_usage: z.stringbool().default(false).exactOptional(),
        replace: V1ListenPostParametersReplaceSchema.exactOptional(),
        search: V1ListenPostParametersSearchSchema.exactOptional(),
        smart_format: z.stringbool().default(false).exactOptional(),
        utterances: z.stringbool().default(false).exactOptional(),
        utt_split: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0.8)
          .exactOptional(),
        version: V1ListenPostParametersVersionSchema.default('latest').exactOptional(),
        mip_opt_out: z.stringbool().default(false).exactOptional(),
        url: z.url(),
      }),
    )
    .output(ListenV1MediaTranscribeResponse200Schema),
  postV1Speak: oc
    .route({
      method: 'POST',
      path: '/v1/speak',
      tags: ['audio'],
      summary: 'Text to Speech transformation',
      description: "Convert text into natural-sounding speech using Deepgram's TTS REST API",
      successDescription: 'Successful text-to-speech transformation',
    })
    .input(
      z.object({
        callback: z.string().exactOptional(),
        callback_method: V1SpeakPostParametersCallbackMethodSchema.default('POST').exactOptional(),
        mip_opt_out: z.stringbool().default(false).exactOptional(),
        tag: V1SpeakPostParametersTagSchema.exactOptional(),
        bit_rate: V1SpeakPostParametersBitRateSchema.default(48000).exactOptional(),
        container: V1SpeakPostParametersContainerSchema.default('wav').exactOptional(),
        encoding: V1SpeakPostParametersEncodingSchema.default('mp3').exactOptional(),
        model: V1SpeakPostParametersModelSchema.default('aura-asteria-en').exactOptional(),
        sample_rate: V1SpeakPostParametersSampleRateSchema.default(24000).exactOptional(),
        speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0.7).max(1.5),
          )
          .default(1)
          .exactOptional(),
        text: z.string().meta({ description: 'The text content to be converted to speech' }),
      }),
    )
    .output(SpeakV1AudioGenerateResponse200Schema),
  postV1Read: oc
    .route({
      method: 'POST',
      path: '/v1/read',
      tags: ['text'],
      summary: 'Analyze text content',
      description: 'Analyze text content using Deepgrams text analysis API',
      successDescription: 'Successful text analysis',
    })
    .input(
      z.object({
        callback: z.string().exactOptional(),
        callback_method: V1ReadPostParametersCallbackMethodSchema.default('POST').exactOptional(),
        sentiment: z.stringbool().default(false).exactOptional(),
        summarize: V1ReadPostParametersSummarizeSchema.exactOptional(),
        tag: V1ReadPostParametersTagSchema.exactOptional(),
        topics: z.stringbool().default(false).exactOptional(),
        custom_topic: V1ReadPostParametersCustomTopicSchema.exactOptional(),
        custom_topic_mode:
          V1ReadPostParametersCustomTopicModeSchema.default('extended').exactOptional(),
        intents: z.stringbool().default(false).exactOptional(),
        custom_intent: V1ReadPostParametersCustomIntentSchema.exactOptional(),
        custom_intent_mode:
          V1ReadPostParametersCustomIntentModeSchema.default('extended').exactOptional(),
        language: z.string().default('en').exactOptional(),
      }),
    )
    .output(ReadV1ResponseSchema),
  getV1Projects: oc
    .route({
      method: 'GET',
      path: '/v1/projects',
      tags: ['projects'],
      summary: 'List Projects',
      description: 'Retrieves basic information about the projects associated with the API key',
      successDescription: 'A list of projects',
    })
    .output(ListProjectsV1ResponseSchema),
  getV1ProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}',
      tags: ['projects'],
      summary: 'Get a Project',
      description: 'Retrieves information about the specified project',
      successDescription: 'A project',
    })
    .input(
      z.object({
        project_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    )
    .output(GetProjectV1ResponseSchema),
  deleteV1ProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}',
      tags: ['projects'],
      summary: 'Delete a Project',
      description: 'Deletes the specified project',
      successDescription: 'A project',
    })
    .input(z.object({ project_id: z.string() }))
    .output(DeleteProjectV1ResponseSchema),
  patchV1ProjectsProjectId: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{project_id}',
      tags: ['projects'],
      summary: 'Update a Project',
      description: 'Updates the name or other properties of an existing project',
      successDescription: 'A project',
    })
    .input(
      z.object({
        project_id: z.string(),
        name: z.string().meta({ description: 'The name of the project' }).exactOptional(),
      }),
    )
    .output(UpdateProjectV1ResponseSchema),
  deleteV1ProjectsProjectIdLeave: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/leave',
      tags: ['projects'],
      summary: 'Leave a Project',
      description: 'Removes the authenticated account from the specific project',
      successDescription: 'Successfully removed account from project',
    })
    .input(z.object({ project_id: z.string() }))
    .output(LeaveProjectV1ResponseSchema),
  getV1ProjectsProjectIdModels: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/models',
      tags: ['models'],
      summary: 'List Project Models',
      description:
        'Returns metadata on all the latest models that a specific project has access to, including non-public models',
      successDescription: 'A list of models',
    })
    .input(z.object({ project_id: z.string(), include_outdated: z.stringbool().exactOptional() }))
    .output(ListModelsV1ResponseSchema),
  getV1ProjectsProjectIdModelsModelId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/models/{model_id}',
      tags: ['models'],
      summary: 'Get a Project Model',
      description: 'Returns metadata for a specific model',
      successDescription: 'A model object that can be either STT or TTS',
    })
    .input(z.object({ project_id: z.string(), model_id: z.string() }))
    .output(GetModelV1ResponseSchema),
  getV1Models: oc
    .route({
      method: 'GET',
      path: '/v1/models',
      tags: ['models'],
      summary: 'List Models',
      description:
        'Returns metadata on all the latest public models. To retrieve custom models, use Get Project Models.',
      successDescription: 'A list of models',
    })
    .input(z.object({ include_outdated: z.stringbool().exactOptional() }))
    .output(ListModelsV1ResponseSchema),
  getV1ModelsModelId: oc
    .route({
      method: 'GET',
      path: '/v1/models/{model_id}',
      tags: ['models'],
      summary: 'Get a specific Model',
      description: 'Returns metadata for a specific public model',
      successDescription: 'A model object that can be either STT or TTS',
    })
    .input(z.object({ model_id: z.string() }))
    .output(GetModelV1ResponseSchema),
  getV1ProjectsProjectIdKeys: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/keys',
      tags: ['keys'],
      summary: 'List Project Keys',
      description: 'Retrieves all API keys associated with the specified project',
      successDescription: 'A list of API keys',
    })
    .input(
      z.object({
        project_id: z.string(),
        status: V1ProjectsProjectIdKeysGetParametersStatusSchema.exactOptional(),
      }),
    )
    .output(ListProjectKeysV1ResponseSchema),
  postV1ProjectsProjectIdKeys: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project_id}/keys',
      tags: ['keys'],
      summary: 'Create a Project Key',
      description: 'Creates a new API key with specified settings for the project',
      successDescription: 'API key created successfully',
    })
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
    .output(CreateKeyV1ResponseSchema),
  getV1ProjectsProjectIdKeysKeyId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/keys/{key_id}',
      tags: ['keys'],
      summary: 'Get a Project Key',
      description: 'Retrieves information about a specified API key',
      successDescription: 'A specific API key',
    })
    .input(z.object({ project_id: z.string(), key_id: z.string() }))
    .output(GetProjectKeyV1ResponseSchema),
  deleteV1ProjectsProjectIdKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/keys/{key_id}',
      tags: ['keys'],
      summary: 'Delete a Project Key',
      description: 'Deletes an API key for a specific project',
      successDescription: 'API key deleted',
    })
    .input(z.object({ project_id: z.string(), key_id: z.string() }))
    .output(DeleteProjectKeyV1ResponseSchema),
  getV1ProjectsProjectIdMembers: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/members',
      tags: ['members'],
      summary: 'List Project Members',
      description: 'Retrieves a list of members for a given project',
      successDescription: 'A list of members for a given project',
    })
    .input(z.object({ project_id: z.string() }))
    .output(ListProjectMembersV1ResponseSchema),
  deleteV1ProjectsProjectIdMembersMemberId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/members/{member_id}',
      tags: ['members'],
      summary: 'Delete a Project Member',
      description: 'Removes a member from the project using their unique member ID',
      successDescription: 'Delete the specific member from the project',
    })
    .input(z.object({ project_id: z.string(), member_id: z.string() }))
    .output(DeleteProjectMemberV1ResponseSchema),
  getV1ProjectsProjectIdMembersMemberIdScopes: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/members/{member_id}/scopes',
      tags: ['scopes'],
      summary: 'List Project Member Scopes',
      description: 'Retrieves a list of scopes for a specific member',
      successDescription: 'A list of scopes for a specific member',
    })
    .input(z.object({ project_id: z.string(), member_id: z.string() }))
    .output(ListProjectMemberScopesV1ResponseSchema),
  putV1ProjectsProjectIdMembersMemberIdScopes: oc
    .route({
      method: 'PUT',
      path: '/v1/projects/{project_id}/members/{member_id}/scopes',
      tags: ['scopes'],
      summary: 'Update Project Member Scopes',
      description: 'Updates the scopes for a specific member',
      successDescription: 'Updated the scopes for a specific member',
    })
    .input(
      z.object({
        project_id: z.string(),
        member_id: z.string(),
        scope: z.string().meta({ description: 'A scope to update' }),
      }),
    )
    .output(UpdateProjectMemberScopesV1ResponseSchema),
  getV1ProjectsProjectIdInvites: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/invites',
      tags: ['invites'],
      summary: 'List Project Invites',
      description: 'Generates a list of invites for a specific project',
      successDescription: 'A list of invites for a specific project',
    })
    .input(z.object({ project_id: z.string() }))
    .output(ListProjectInvitesV1ResponseSchema),
  postV1ProjectsProjectIdInvites: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project_id}/invites',
      tags: ['invites'],
      summary: 'Create a Project Invite',
      description: 'Generates an invite for a specific project',
      successDescription: 'The invite was successfully generated',
    })
    .input(
      z.object({
        project_id: z.string(),
        email: z.string().meta({ description: 'The email address of the invitee' }),
        scope: z.string().meta({ description: 'The scope of the invitee' }),
      }),
    )
    .output(CreateProjectInviteV1ResponseSchema),
  deleteV1ProjectsProjectIdInvitesEmail: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/invites/{email}',
      tags: ['invites'],
      summary: 'Delete a Project Invite',
      description: 'Deletes an invite for a specific project',
      successDescription: 'The invite was successfully deleted',
    })
    .input(z.object({ project_id: z.string(), email: z.string() }))
    .output(DeleteProjectInviteV1ResponseSchema),
  getV1ProjectsProjectIdRequests: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/requests',
      tags: ['requests'],
      summary: 'List Project Requests',
      description: 'Generates a list of requests for a specific project',
      successDescription: 'A list of requests for a specific project',
    })
    .input(
      z.object({
        project_id: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        accessor: z.string().exactOptional(),
        request_id: z.string().exactOptional(),
        deployment: V1ProjectsProjectIdRequestsGetParametersDeploymentSchema.exactOptional(),
        endpoint: V1ProjectsProjectIdRequestsGetParametersEndpointSchema.exactOptional(),
        method: V1ProjectsProjectIdRequestsGetParametersMethodSchema.exactOptional(),
        status: V1ProjectsProjectIdRequestsGetParametersStatusSchema.exactOptional(),
      }),
    )
    .output(ListProjectRequestsV1ResponseSchema),
  getV1ProjectsProjectIdRequestsRequestId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/requests/{request_id}',
      tags: ['requests'],
      summary: 'Get a Project Request',
      description: 'Retrieves a specific request for a specific project',
      successDescription: 'A specific request for a specific project',
    })
    .input(z.object({ project_id: z.string(), request_id: z.string() }))
    .output(GetProjectRequestV1ResponseSchema),
  getV1ProjectsProjectIdUsage: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/usage',
      tags: ['usage'],
      summary: 'Get Project Usage',
      description:
        'Retrieves the usage for a specific project. Use Get Project Usage Breakdown for a more comprehensive usage summary.',
      deprecated: true,
      successDescription: 'A specific request for a specific project',
    })
    .input(
      z.object({
        project_id: z.string(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        accessor: z.string().exactOptional(),
        alternatives: z.stringbool().exactOptional(),
        callback_method: z.stringbool().exactOptional(),
        callback: z.stringbool().exactOptional(),
        channels: z.stringbool().exactOptional(),
        custom_intent_mode: z.stringbool().exactOptional(),
        custom_intent: z.stringbool().exactOptional(),
        custom_topic_mode: z.stringbool().exactOptional(),
        custom_topic: z.stringbool().exactOptional(),
        deployment: V1ProjectsProjectIdUsageGetParametersDeploymentSchema.exactOptional(),
        detect_entities: z.stringbool().exactOptional(),
        detect_language: z.stringbool().exactOptional(),
        diarize: z.stringbool().exactOptional(),
        dictation: z.stringbool().exactOptional(),
        encoding: z.stringbool().exactOptional(),
        endpoint: V1ProjectsProjectIdUsageGetParametersEndpointSchema.exactOptional(),
        extra: z.stringbool().exactOptional(),
        filler_words: z.stringbool().exactOptional(),
        intents: z.stringbool().exactOptional(),
        keyterm: z.stringbool().exactOptional(),
        keywords: z.stringbool().exactOptional(),
        language: z.stringbool().exactOptional(),
        measurements: z.stringbool().exactOptional(),
        method: V1ProjectsProjectIdUsageGetParametersMethodSchema.exactOptional(),
        model: z.string().exactOptional(),
        multichannel: z.stringbool().exactOptional(),
        numerals: z.stringbool().exactOptional(),
        paragraphs: z.stringbool().exactOptional(),
        profanity_filter: z.stringbool().exactOptional(),
        punctuate: z.stringbool().exactOptional(),
        redact: z.stringbool().exactOptional(),
        replace: z.stringbool().exactOptional(),
        sample_rate: z.stringbool().exactOptional(),
        search: z.stringbool().exactOptional(),
        sentiment: z.stringbool().exactOptional(),
        smart_format: z.stringbool().exactOptional(),
        summarize: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        topics: z.stringbool().exactOptional(),
        utt_split: z.stringbool().exactOptional(),
        utterances: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
      }),
    )
    .output(UsageV1ResponseSchema),
  getV1ProjectsProjectIdUsageFields: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/usage/fields',
      tags: ['fields'],
      summary: 'List Project Usage Fields',
      description:
        'Lists the features, models, tags, languages, and processing method used for requests in the specified project',
      successDescription: 'A list of fields for a specific project',
    })
    .input(
      z.object({
        project_id: z.string(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
      }),
    )
    .output(UsageFieldsV1ResponseSchema),
  getV1ProjectsProjectIdUsageBreakdown: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/usage/breakdown',
      tags: ['breakdown'],
      summary: 'Get Project Usage Breakdown',
      description:
        'Retrieves the usage breakdown for a specific project, with various filter options by API feature or by groupings. Setting a feature (e.g. diarize) to true includes requests that used that feature, while false excludes requests that used it. Multiple true filters are combined with OR logic, while false filters use AND logic.',
      successDescription: 'Usage breakdown response',
    })
    .input(
      z.object({
        project_id: z.string(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
        grouping: V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema.exactOptional(),
        accessor: z.string().exactOptional(),
        alternatives: z.stringbool().exactOptional(),
        callback_method: z.stringbool().exactOptional(),
        callback: z.stringbool().exactOptional(),
        channels: z.stringbool().exactOptional(),
        custom_intent_mode: z.stringbool().exactOptional(),
        custom_intent: z.stringbool().exactOptional(),
        custom_topic_mode: z.stringbool().exactOptional(),
        custom_topic: z.stringbool().exactOptional(),
        deployment: V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema.exactOptional(),
        detect_entities: z.stringbool().exactOptional(),
        detect_language: z.stringbool().exactOptional(),
        diarize: z.stringbool().exactOptional(),
        dictation: z.stringbool().exactOptional(),
        encoding: z.stringbool().exactOptional(),
        endpoint: V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema.exactOptional(),
        extra: z.stringbool().exactOptional(),
        filler_words: z.stringbool().exactOptional(),
        intents: z.stringbool().exactOptional(),
        keyterm: z.stringbool().exactOptional(),
        keywords: z.stringbool().exactOptional(),
        language: z.stringbool().exactOptional(),
        measurements: z.stringbool().exactOptional(),
        method: V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema.exactOptional(),
        model: z.string().exactOptional(),
        multichannel: z.stringbool().exactOptional(),
        numerals: z.stringbool().exactOptional(),
        paragraphs: z.stringbool().exactOptional(),
        profanity_filter: z.stringbool().exactOptional(),
        punctuate: z.stringbool().exactOptional(),
        redact: z.stringbool().exactOptional(),
        replace: z.stringbool().exactOptional(),
        sample_rate: z.stringbool().exactOptional(),
        search: z.stringbool().exactOptional(),
        sentiment: z.stringbool().exactOptional(),
        smart_format: z.stringbool().exactOptional(),
        summarize: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        topics: z.stringbool().exactOptional(),
        utt_split: z.stringbool().exactOptional(),
        utterances: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
      }),
    )
    .output(UsageBreakdownV1ResponseSchema),
  getV1ProjectsProjectIdBalances: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/balances',
      tags: ['balances'],
      summary: 'Get Project Balances',
      description: 'Generates a list of outstanding balances for the specified project',
      successDescription: 'A list of outstanding balances',
    })
    .input(z.object({ project_id: z.string() }))
    .output(ListProjectBalancesV1ResponseSchema),
  getV1ProjectsProjectIdBalancesBalanceId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/balances/{balance_id}',
      tags: ['balances'],
      summary: 'Get a Project Balance',
      description: 'Retrieves details about the specified balance',
      successDescription: 'A specific balance',
    })
    .input(z.object({ project_id: z.string(), balance_id: z.string() }))
    .output(GetProjectBalanceV1ResponseSchema),
  getV1ProjectsProjectIdBillingBreakdown: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/billing/breakdown',
      tags: ['breakdown'],
      summary: 'Get Project Billing Breakdown',
      description:
        'Retrieves the billing summary for a specific project, with various filter options or by grouping options.',
      successDescription: 'Billing breakdown response',
    })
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
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema),
          )
          .exactOptional(),
      }),
    )
    .output(BillingBreakdownV1ResponseSchema),
  getV1ProjectsProjectIdBillingFields: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/billing/fields',
      tags: ['fields'],
      summary: 'List Project Billing Fields',
      description:
        'Lists the accessors, deployment types, tags, and line items used for billing data in the specified time period. Use this endpoint if you want to filter your results from the Billing Breakdown endpoint and want to know what filters are available.',
      successDescription: 'A list of billing fields for a specific project',
    })
    .input(
      z.object({
        project_id: z.string(),
        start: z.iso.date().exactOptional(),
        end: z.iso.date().exactOptional(),
      }),
    )
    .output(ListBillingFieldsV1ResponseSchema),
  getV1ProjectsProjectIdPurchases: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/purchases',
      tags: ['purchases'],
      summary: 'List Project Purchases',
      description: 'Returns the original purchased amount on an order transaction',
      successDescription: 'A list of purchases for a specific project',
    })
    .input(
      z.object({
        project_id: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(ListProjectPurchasesV1ResponseSchema),
  getV1ProjectsProjectIdSelfHostedDistributionCredentials: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/self-hosted/distribution/credentials',
      tags: ['distributionCredentials'],
      summary: 'List Project Self-Hosted Distribution Credentials',
      description: 'Lists sets of distribution credentials for the specified project',
      successDescription: 'A list of distribution credentials for a specific project',
    })
    .input(z.object({ project_id: z.string() }))
    .output(ListProjectDistributionCredentialsV1ResponseSchema),
  postV1ProjectsProjectIdSelfHostedDistributionCredentials: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{project_id}/self-hosted/distribution/credentials',
      tags: ['distributionCredentials'],
      summary: 'Create a Project Self-Hosted Distribution Credential',
      description: 'Creates a set of distribution credentials for the specified project',
      successDescription: 'Single distribution credential',
    })
    .input(
      z.object({
        project_id: z.string(),
        scopes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
            ),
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
    .output(CreateProjectDistributionCredentialsV1ResponseSchema),
  getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{project_id}/self-hosted/distribution/credentials/{distribution_credentials_id}',
      tags: ['distributionCredentials'],
      summary: 'Get a Project Self-Hosted Distribution Credential',
      description: 'Returns a set of distribution credentials for the specified project',
      successDescription: 'Single distribution credential',
    })
    .input(z.object({ project_id: z.string(), distribution_credentials_id: z.string() }))
    .output(GetProjectDistributionCredentialsV1ResponseSchema),
  deleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{project_id}/self-hosted/distribution/credentials/{distribution_credentials_id}',
      tags: ['distributionCredentials'],
      summary: 'Delete a Project Self-Hosted Distribution Credential',
      description: 'Deletes a set of distribution credentials for the specified project',
      successDescription: 'Single distribution credential',
    })
    .input(z.object({ project_id: z.string(), distribution_credentials_id: z.string() }))
    .output(GetProjectDistributionCredentialsV1ResponseSchema),
  postV1AuthGrant: oc
    .route({
      method: 'POST',
      path: '/v1/auth/grant',
      tags: ['tokens'],
      summary: 'Token-based Authentication',
      description:
        'Generates a temporary JSON Web Token (JWT) with a 30-second (by default) TTL and usage::write permission for core voice APIs, requiring an API key with Member or higher authorization. Tokens created with this endpoint will not work with the Manage APIs.',
      successDescription: 'Grant response',
    })
    .input(GrantV1RequestSchema)
    .output(GrantV1ResponseSchema),
  postV2Speak: oc
    .route({
      method: 'POST',
      path: '/v2/speak',
      tags: ['audio'],
      summary: 'Flux Text to Speech (batch)',
      description:
        "Synthesize a complete block of text into a single audio response using Deepgram's Flux TTS batch (REST) API. Use this for pre-rendering fixed audio (IVR prompts, notifications, narration) where the whole text is known up front and you don't need incremental playback or interruption.",
      successDescription:
        'Returns the synthesized audio in the requested encoding as a binary stream. When a `callback` URL is supplied, the request is processed asynchronously and the response body is instead a JSON acknowledgement (Content-Type `application/json`) of the form {"request_id": "..."}, with the audio delivered to the callback URL. Because this endpoint is typed as a binary audio stream, SDK callers that set `callback` receive this JSON acknowledgement through the audio byte iterator as raw bytes and must join the chunks and parse `request_id` themselves.',
    })
    .input(
      z.object({
        callback: z.string().exactOptional(),
        callback_method: V2SpeakPostParametersCallbackMethodSchema.default('POST').exactOptional(),
        mip_opt_out: z.stringbool().default(false).exactOptional(),
        tag: V2SpeakPostParametersTagSchema.exactOptional(),
        bit_rate: V2SpeakPostParametersBitRateSchema.default(48000).exactOptional(),
        container: V2SpeakPostParametersContainerSchema.default('wav').exactOptional(),
        encoding: V2SpeakPostParametersEncodingSchema.default('mp3').exactOptional(),
        expressivity: V2SpeakPostParametersExpressivitySchema.default(0).exactOptional(),
        model: z.string(),
        normalize_volume: z.stringbool().default(true).exactOptional(),
        sample_rate: V2SpeakPostParametersSampleRateSchema.default(24000).exactOptional(),
        speed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0.5).max(1.5).multipleOf(0.05),
          )
          .default(1)
          .exactOptional(),
        priority: V2SpeakPostParametersPrioritySchema.exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
          }),
      }),
    )
    .output(SpeakV2AcceptedResponseSchema),
}
