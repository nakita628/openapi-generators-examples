import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ project_id: type('string') }))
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
      type({
        project_id: type('string'),
        config: type('string').describe(
          'A valid JSON string representing the agent block of a Settings message',
        ),
        'metadata?': type({ '[string]': 'string' }).describe(
          'A map of arbitrary key-value pairs for labeling or organizing the agent configuration',
        ),
        'api_version?': type('number.integer').describe('API version. Defaults to 1'),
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
    .input(type({ project_id: type('string'), agent_id: type('string') }))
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
      type({
        project_id: type('string'),
        agent_id: type('string'),
        metadata: type({ '[string]': 'string' }).describe(
          'A map of string key-value pairs to associate with this agent configuration',
        ),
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
    .input(type({ project_id: type('string'), agent_id: type('string') }))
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
    .input(type({ project_id: type('string') }))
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
      type({
        project_id: type('string'),
        key: type('string').describe('The variable name, following the DG_<VARIABLE_NAME> format'),
        value: type('unknown').describe(
          'The value to substitute. Can be any valid JSON type (string, number, boolean, object, or array)',
        ),
        'api_version?': type('number.integer').describe('API version. Defaults to 1'),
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
    .input(type({ project_id: type('string'), variable_id: type('string') }))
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
    .input(type({ project_id: type('string'), variable_id: type('string') }))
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
      type({
        project_id: type('string'),
        variable_id: type('string'),
        value: type('unknown').describe('The new value to substitute'),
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
      type({
        'callback?': type('string'),
        'callback_method?': V1ListenPostParametersCallbackMethodSchema,
        'extra?': V1ListenPostParametersExtraSchema,
        'sentiment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'summarize?': V1ListenPostParametersSummarizeSchema,
        'tag?': V1ListenPostParametersTagSchema,
        'topics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'custom_topic?': V1ListenPostParametersCustomTopicSchema,
        'custom_topic_mode?': V1ListenPostParametersCustomTopicModeSchema,
        'intents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'custom_intent?': V1ListenPostParametersCustomIntentSchema,
        'custom_intent_mode?': V1ListenPostParametersCustomIntentModeSchema,
        'detect_entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'detect_language?': V1ListenPostParametersDetectLanguageSchema,
        'diarize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'diarize_model?': V1ListenPostParametersDiarizeModelSchema,
        'dictation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'encoding?': V1ListenPostParametersEncodingSchema,
        'filler_words?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'keyterm?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'keywords?': V1ListenPostParametersKeywordsSchema,
        'language?': type('string'),
        'language_hint?': V1ListenPostParametersLanguageHintSchema,
        'measurements?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'model?': V1ListenPostParametersModelSchema,
        'multichannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'numerals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'paragraphs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'profanity_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'punctuate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'redact?': V1ListenPostParametersRedactSchema,
        'redact_usage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'replace?': V1ListenPostParametersReplaceSchema,
        'search?': V1ListenPostParametersSearchSchema,
        'smart_format?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'utterances?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'utt_split?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'version?': V1ListenPostParametersVersionSchema,
        'mip_opt_out?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        url: type('string.url'),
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
      type({
        'callback?': type('string'),
        'callback_method?': V1SpeakPostParametersCallbackMethodSchema,
        'mip_opt_out?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': V1SpeakPostParametersTagSchema,
        'bit_rate?': V1SpeakPostParametersBitRateSchema,
        'container?': V1SpeakPostParametersContainerSchema,
        'encoding?': V1SpeakPostParametersEncodingSchema,
        'model?': V1SpeakPostParametersModelSchema,
        'sample_rate?': V1SpeakPostParametersSampleRateSchema,
        'speed?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0.7 & number <= 1.5'),
        text: type('string').describe('The text content to be converted to speech'),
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
      type({
        'callback?': type('string'),
        'callback_method?': V1ReadPostParametersCallbackMethodSchema,
        'sentiment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'summarize?': V1ReadPostParametersSummarizeSchema,
        'tag?': V1ReadPostParametersTagSchema,
        'topics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'custom_topic?': V1ReadPostParametersCustomTopicSchema,
        'custom_topic_mode?': V1ReadPostParametersCustomTopicModeSchema,
        'intents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'custom_intent?': V1ReadPostParametersCustomIntentSchema,
        'custom_intent_mode?': V1ReadPostParametersCustomIntentModeSchema,
        'language?': type('string'),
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
      type({
        project_id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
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
    .input(type({ project_id: type('string') }))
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
      type({
        project_id: type('string'),
        'name?': type('string').describe('The name of the project'),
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
    .input(type({ project_id: type('string') }))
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
    .input(
      type({
        project_id: type('string'),
        'include_outdated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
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
    .input(type({ project_id: type('string'), model_id: type('string') }))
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
    .input(
      type({
        'include_outdated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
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
    .input(type({ model_id: type('string') }))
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
      type({
        project_id: type('string'),
        'status?': V1ProjectsProjectIdKeysGetParametersStatusSchema,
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
      type({
        project_id: type('string'),
        comment: type('string'),
        scopes: type('string[]'),
        'tags?': type('string[]'),
        'expiration_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'time_to_live_in_seconds?': type('number'),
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
    .input(type({ project_id: type('string'), key_id: type('string') }))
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
    .input(type({ project_id: type('string'), key_id: type('string') }))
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
    .input(type({ project_id: type('string') }))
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
    .input(type({ project_id: type('string'), member_id: type('string') }))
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
    .input(type({ project_id: type('string'), member_id: type('string') }))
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
      type({
        project_id: type('string'),
        member_id: type('string'),
        scope: type('string').describe('A scope to update'),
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
    .input(type({ project_id: type('string') }))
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
      type({
        project_id: type('string'),
        email: type('string').describe('The email address of the invitee'),
        scope: type('string').describe('The scope of the invitee'),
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
    .input(type({ project_id: type('string'), email: type('string') }))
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
      type({
        project_id: type('string'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'accessor?': type('string'),
        'request_id?': type('string'),
        'deployment?': V1ProjectsProjectIdRequestsGetParametersDeploymentSchema,
        'endpoint?': V1ProjectsProjectIdRequestsGetParametersEndpointSchema,
        'method?': V1ProjectsProjectIdRequestsGetParametersMethodSchema,
        'status?': V1ProjectsProjectIdRequestsGetParametersStatusSchema,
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
    .input(type({ project_id: type('string'), request_id: type('string') }))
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
      type({
        project_id: type('string'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'accessor?': type('string'),
        'alternatives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'callback_method?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'callback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'channels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'custom_intent_mode?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'custom_intent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'custom_topic_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'custom_topic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deployment?': V1ProjectsProjectIdUsageGetParametersDeploymentSchema,
        'detect_entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'detect_language?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'diarize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dictation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'encoding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'endpoint?': V1ProjectsProjectIdUsageGetParametersEndpointSchema,
        'extra?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filler_words?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'intents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'keyterm?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'keywords?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'measurements?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'method?': V1ProjectsProjectIdUsageGetParametersMethodSchema,
        'model?': type('string'),
        'multichannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'numerals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'paragraphs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'profanity_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'punctuate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'redact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'replace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sample_rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sentiment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'smart_format?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'summarize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': type('string'),
        'topics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'utt_split?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'utterances?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        project_id: type('string'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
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
      type({
        project_id: type('string'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'grouping?': V1ProjectsProjectIdUsageBreakdownGetParametersGroupingSchema,
        'accessor?': type('string'),
        'alternatives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'callback_method?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'callback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'channels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'custom_intent_mode?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'custom_intent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'custom_topic_mode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'custom_topic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'deployment?': V1ProjectsProjectIdUsageBreakdownGetParametersDeploymentSchema,
        'detect_entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'detect_language?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'diarize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dictation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'encoding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'endpoint?': V1ProjectsProjectIdUsageBreakdownGetParametersEndpointSchema,
        'extra?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filler_words?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'intents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'keyterm?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'keywords?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'language?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'measurements?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'method?': V1ProjectsProjectIdUsageBreakdownGetParametersMethodSchema,
        'model?': type('string'),
        'multichannel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'numerals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'paragraphs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'profanity_filter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'punctuate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'redact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'replace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sample_rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sentiment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'smart_format?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'summarize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': type('string'),
        'topics?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'utt_split?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'utterances?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ project_id: type('string') }))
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
    .input(type({ project_id: type('string'), balance_id: type('string') }))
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
      type({
        project_id: type('string'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'accessor?': type('string'),
        'deployment?': V1ProjectsProjectIdBillingBreakdownGetParametersDeploymentSchema,
        'tag?': type('string'),
        'line_item?': type('string'),
        'grouping?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(V1ProjectsProjectIdBillingBreakdownGetParametersGroupingSchemaItemsSchema).array(),
        ),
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
      type({
        project_id: type('string'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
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
      type({
        project_id: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 1000'),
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
    .input(type({ project_id: type('string') }))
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
      type({
        project_id: type('string'),
        'scopes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersScopesSchemaItemsSchema,
          ).array(),
        ),
        'provider?':
          V1ProjectsProjectIdSelfHostedDistributionCredentialsPostParametersProviderSchema,
        'comment?': type('string').describe('Optional comment about the credentials'),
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
    .input(type({ project_id: type('string'), distribution_credentials_id: type('string') }))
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
    .input(type({ project_id: type('string'), distribution_credentials_id: type('string') }))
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
      type({
        'callback?': type('string'),
        'callback_method?': V2SpeakPostParametersCallbackMethodSchema,
        'mip_opt_out?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': V2SpeakPostParametersTagSchema,
        'bit_rate?': V2SpeakPostParametersBitRateSchema,
        'container?': V2SpeakPostParametersContainerSchema,
        'encoding?': V2SpeakPostParametersEncodingSchema,
        'expressivity?': V2SpeakPostParametersExpressivitySchema,
        model: type('string'),
        'normalize_volume?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sample_rate?': V2SpeakPostParametersSampleRateSchema,
        'speed?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0.5 & number <= 1.5 & number % 0.05'),
        'priority?': V2SpeakPostParametersPrioritySchema,
        text: type('string').describe(
          'The text content to be converted to speech. For English, German, Dutch, French, Hindi, Italian, Japanese, Portuguese, Russian and Spanish, the server normalizes the text (numbers, dates, abbreviations) before synthesis; the other languages are in Early Access without text normalization, so write numbers and dates out in words. May contain inline pause controls (`\\{pause:500ms\\}`, 500-3000 ms in 100 ms steps, at most 8 per request) and inline pronunciation controls (`\\{"word": "...", "pronounce": "<IPA>"\\}`, Early Access). Pronunciation cannot be combined with pause or with a `speed` other than `1.0`, and `speed` is capped at `1.15` when a pause is present. See [Speed, Pause, Pronunciation](/docs/tts-voice-controls).',
        ),
      }),
    )
    .output(SpeakV2AcceptedResponseSchema),
}
