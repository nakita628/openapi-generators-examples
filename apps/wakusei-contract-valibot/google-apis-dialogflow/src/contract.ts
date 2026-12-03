import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema,
  GoogleCloudDialogflowCxV3beta1AgentSchema,
  GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema,
  GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ConversationTurnSchema,
  GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema,
  GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema,
  GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema,
  GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema,
  GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema,
  GoogleCloudDialogflowCxV3beta1EventHandlerSchema,
  GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema,
  GoogleCloudDialogflowCxV3beta1ExperimentResultSchema,
  GoogleCloudDialogflowCxV3beta1ExperimentSchema,
  GoogleCloudDialogflowCxV3beta1FlowSchema,
  GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema,
  GoogleCloudDialogflowCxV3beta1FormSchema,
  GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema,
  GoogleCloudDialogflowCxV3beta1FulfillmentSchema,
  GoogleCloudDialogflowCxV3beta1IntentParameterSchema,
  GoogleCloudDialogflowCxV3beta1IntentSchema,
  GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema,
  GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema,
  GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema,
  GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema,
  GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema,
  GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema,
  GoogleCloudDialogflowCxV3beta1MatchSchema,
  GoogleCloudDialogflowCxV3beta1NluSettingsSchema,
  GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema,
  GoogleCloudDialogflowCxV3beta1PageSchema,
  GoogleCloudDialogflowCxV3beta1QueryInputSchema,
  GoogleCloudDialogflowCxV3beta1QueryParametersSchema,
  GoogleCloudDialogflowCxV3beta1RolloutConfigSchema,
  GoogleCloudDialogflowCxV3beta1RolloutStateSchema,
  GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema,
  GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema,
  GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema,
  GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema,
  GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema,
  GoogleCloudDialogflowCxV3beta1TestCaseResultSchema,
  GoogleCloudDialogflowCxV3beta1TestCaseSchema,
  GoogleCloudDialogflowCxV3beta1TestConfigSchema,
  GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema,
  GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema,
  GoogleCloudDialogflowCxV3beta1TransitionRouteSchema,
  GoogleCloudDialogflowCxV3beta1VariantsHistorySchema,
  GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema,
  GoogleCloudDialogflowCxV3beta1WebhookSchema,
  GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema,
  GoogleCloudLocationListLocationsResponseSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from './components'

export const contract = {
  getV3beta1AgentTestCasesCalculateCoverage: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{agent}/testCases:calculateCoverage',
      tags: ['projects'],
      description: 'Calculates the test coverage for an agent.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        agent: v.string(),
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
        type: v.optional(
          v.picklist([
            'COVERAGE_TYPE_UNSPECIFIED',
            'INTENT',
            'PAGE_TRANSITION',
            'TRANSITION_ROUTE_GROUP',
          ]),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1CalculateCoverageResponseSchema),
  postV3beta1BaseVersionCompareVersions: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{baseVersion}:compareVersions',
      tags: ['projects'],
      description: 'Compares the specified base version with target version.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        baseVersion: v.string(),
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
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The language to compare the flow versions for. If not specified, the agent's default language is used. [Many languages](https://cloud.google.com/dialogflow/docs/reference/language) are supported. Note: languages must be enabled in the agent before they can be used.",
            ),
          ),
        ),
        targetVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Name of the target flow version to compare with the base version. Use version ID `0` to indicate the draft version of the specified flow. Format: `projects//locations//agents//flows//versions/`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1CompareVersionsResponseSchema),
  postV3beta1EnvironmentDeployFlow: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{environment}:deployFlow',
      tags: ['projects'],
      description:
        'Deploys a flow to the specified Environment. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: DeployFlowMetadata - `response`: DeployFlowResponse',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        environment: v.string(),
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
        flowVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The flow version to deploy. Format: `projects//locations//agents// flows//versions/`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV3beta1EnvironmentRunContinuousTest: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{environment}:runContinuousTest',
      tags: ['projects'],
      description:
        'Kicks off a continuous test under the specified Environment. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: RunContinuousTestMetadata - `response`: RunContinuousTestResponse',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        environment: v.string(),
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
  getV3beta1Name: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{name}',
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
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
        languageCode: v.optional(v.string()),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  deleteV3beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v3beta1/{name}',
      tags: ['projects'],
      description: 'Deletes the specified SecuritySettings.',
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
  patchV3beta1Name: oc
    .route({
      method: 'PATCH',
      path: '/v3beta1/{name}',
      tags: ['projects'],
      description: 'Updates the specified SecuritySettings.',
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
        audioExportSettings: v.optional(
          GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema,
        ),
        deidentifyTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "[DLP](https://cloud.google.com/dlp/docs) deidentify template name. Use this template to define de-identification configuration for the content. The `DLP De-identify Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, Dialogflow replaces sensitive info with `[redacted]` text. The template name will have one of the following formats: `projects//locations//deidentifyTemplates/` OR `organizations//locations//deidentifyTemplates/` Note: `deidentify_template` must be located in the same region as the `SecuritySettings`.",
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human-readable name of the security settings, unique within the location.',
            ),
          ),
        ),
        insightsExportSettings: v.optional(
          GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema,
        ),
        inspectTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "[DLP](https://cloud.google.com/dlp/docs) inspect template name. Use this template to define inspect base settings. The `DLP Inspect Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, we use the default DLP inspect config. The template name will have one of the following formats: `projects//locations//inspectTemplates/` OR `organizations//locations//inspectTemplates/` Note: `inspect_template` must be located in the same region as the `SecuritySettings`.",
            ),
          ),
        ),
        purgeDataTypes: v.optional(
          v.pipe(
            v.array(v.picklist(['PURGE_DATA_TYPE_UNSPECIFIED', 'DIALOGFLOW_HISTORY'])),
            v.description(
              'List of types of data to remove when retention settings triggers purge.',
            ),
          ),
        ),
        redactionScope: v.optional(
          v.pipe(
            v.picklist(['REDACTION_SCOPE_UNSPECIFIED', 'REDACT_DISK_STORAGE']),
            v.description(
              'Defines the data for which Dialogflow applies redaction. Dialogflow does not redact data that it does not have access to – for example, Cloud logging.',
            ),
          ),
        ),
        redactionStrategy: v.optional(
          v.pipe(
            v.picklist(['REDACTION_STRATEGY_UNSPECIFIED', 'REDACT_WITH_SERVICE']),
            v.description('Strategy that defines how we do redaction.'),
          ),
        ),
        retentionWindowDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "Retains data in interaction logging for the specified number of days. This does not apply to Cloud logging, which is owned by the user - not Dialogflow. User must set a value lower than Dialogflow's default 365d TTL (30 days for Agent Assist traffic), higher value will be ignored and use default. Setting a value higher than that has no effect. A missing value or setting to 0 also means we use default TTL.",
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema),
  getV3beta1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{name}/locations',
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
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
    .output(GoogleCloudLocationListLocationsResponseSchema),
  getV3beta1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{name}/operations',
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
  postV3beta1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{name}:cancel',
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
  postV3beta1NameExport: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{name}:export',
      tags: ['projects'],
      description:
        'Exports the specified flow to a binary file. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: An empty [Struct message](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#struct) - `response`: ExportFlowResponse Note that resources (e.g. intents, entities, webhooks) that the flow references will also be exported.',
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
        flowUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the flow to. The format of this URI must be `gs:///`. If left unspecified, the serialized flow is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
            ),
          ),
        ),
        includeReferencedFlows: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Optional. Whether to export flows referenced by the specified flow.'),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV3beta1NameLoad: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{name}:load',
      tags: ['projects'],
      description:
        'Loads resources in the specified version to the draft flow. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: An empty [Struct message](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#struct) - `response`: An [Empty message](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#empty)',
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
        allowOverrideAgentResources: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "This field is used to prevent accidental overwrite of other agent resources, which can potentially impact other flow's behavior. If `allow_override_agent_resources` is false, conflicted agent-level resources will not be overridden (i.e. intents, entities, webhooks).",
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV3beta1NameLookupEnvironmentHistory: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{name}:lookupEnvironmentHistory',
      tags: ['projects'],
      description: 'Looks up the history of the specified Environment.',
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
    .output(GoogleCloudDialogflowCxV3beta1LookupEnvironmentHistoryResponseSchema),
  postV3beta1NameRestore: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{name}:restore',
      tags: ['projects'],
      description:
        'Restores the specified agent from a binary file. Replaces the current agent with a new one. Note that all existing resources in agent (e.g. intents, entity types, flows) will be removed. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: An empty [Struct message](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#struct) - `response`: An [Empty message](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#empty) Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).',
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
        agentContent: v.optional(
          v.pipe(v.string(), v.description('Uncompressed raw byte content for agent.')),
        ),
        agentUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to restore agent from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
            ),
          ),
        ),
        restoreOption: v.optional(
          v.pipe(
            v.picklist(['RESTORE_OPTION_UNSPECIFIED', 'KEEP', 'FALLBACK']),
            v.description('Agent restore mode. If not specified, `KEEP` is assumed.'),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV3beta1NameRun: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{name}:run',
      tags: ['projects'],
      description:
        'Kicks off a test case run. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: RunTestCaseMetadata - `response`: RunTestCaseResponse',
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
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Environment name. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV3beta1NameStart: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{name}:start',
      tags: ['projects'],
      description:
        'Starts the specified Experiment. This rpc only changes the state of experiment from PENDING to RUNNING.',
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
    .output(GoogleCloudDialogflowCxV3beta1ExperimentSchema),
  postV3beta1NameStop: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{name}:stop',
      tags: ['projects'],
      description:
        'Stops the specified Experiment. This rpc only changes the state of experiment from RUNNING to DONE.',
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
    .output(GoogleCloudDialogflowCxV3beta1ExperimentSchema),
  postV3beta1NameTrain: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{name}:train',
      tags: ['projects'],
      description:
        "Trains the specified flow. Note that only the flow in 'draft' environment is trained. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: An empty [Struct message](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#struct) - `response`: An [Empty message](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#empty) Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).",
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
  postV3beta1NameValidate: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{name}:validate',
      tags: ['projects'],
      description:
        'Validates the specified flow and creates or updates validation results. Please call this API after the training is completed to get the complete validation results.',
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
        languageCode: v.optional(
          v.pipe(
            v.string(),
            v.description("If not specified, the agent's default language is used."),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1FlowValidationResultSchema),
  getV3beta1ParentAgents: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/agents',
      tags: ['projects'],
      description: 'Returns the list of all agents in the specified location.',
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
    .output(GoogleCloudDialogflowCxV3beta1ListAgentsResponseSchema),
  postV3beta1ParentAgents: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/agents',
      tags: ['projects'],
      description:
        'Creates an agent in the specified location. Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).',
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
        advancedSettings: v.optional(GoogleCloudDialogflowCxV3beta1AdvancedSettingsSchema),
        avatarUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The URI of the agent's avatar. Avatars are used throughout the Dialogflow console and in the self-hosted [Web Demo](https://cloud.google.com/dialogflow/docs/integrations/web-demo) integration.",
            ),
          ),
        ),
        defaultLanguageCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The default language of the agent as a language tag. See [Language Support](https://cloud.google.com/dialogflow/cx/docs/reference/language) for a list of the currently supported language codes. This field cannot be set by the Agents.UpdateAgent method.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the agent. The maximum length is 500 characters. If exceeded, the request is rejected.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human-readable name of the agent, unique within the location.',
            ),
          ),
        ),
        enableSpellCorrection: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if automatic spell correction is enabled in detect intent requests.',
            ),
          ),
        ),
        enableStackdriverLogging: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates if stackdriver logging is enabled for the agent. Please use agent.advanced_settings instead.',
            ),
          ),
        ),
        locked: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the agent is locked for changes. If the agent is locked, modifications to the agent will be rejected except for RestoreAgent.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the agent. Required for the Agents.UpdateAgent method. Agents.CreateAgent populates the name automatically. Format: `projects//locations//agents/`.',
            ),
          ),
        ),
        securitySettings: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the SecuritySettings reference for the agent. Format: `projects//locations//securitySettings/`.',
            ),
          ),
        ),
        speechToTextSettings: v.optional(GoogleCloudDialogflowCxV3beta1SpeechToTextSettingsSchema),
        startFlow: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. Name of the start flow in this agent. A start flow will be automatically created when the agent is created, and can only be deleted by deleting the agent. Format: `projects//locations//agents//flows/`.',
            ),
          ),
        ),
        supportedLanguageCodes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The list of all languages supported by the agent (except for the `default_language_code`).',
            ),
          ),
        ),
        textToSpeechSettings: v.optional(GoogleCloudDialogflowCxV3beta1TextToSpeechSettingsSchema),
        timeZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The time zone of the agent from the [time zone database](https://www.iana.org/time-zones), e.g., America/New_York, Europe/Paris.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1AgentSchema),
  getV3beta1ParentChangelogs: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/changelogs',
      tags: ['projects'],
      description: 'Returns the list of Changelogs.',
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
    .output(GoogleCloudDialogflowCxV3beta1ListChangelogsResponseSchema),
  getV3beta1ParentContinuousTestResults: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/continuousTestResults',
      tags: ['projects'],
      description: 'Fetches a list of continuous test results for a given environment.',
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
    .output(GoogleCloudDialogflowCxV3beta1ListContinuousTestResultsResponseSchema),
  getV3beta1ParentDeployments: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/deployments',
      tags: ['projects'],
      description: 'Returns the list of all deployments in the specified Environment.',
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
    .output(GoogleCloudDialogflowCxV3beta1ListDeploymentsResponseSchema),
  getV3beta1ParentEntityTypes: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/entityTypes',
      tags: ['projects'],
      description: 'Returns the list of all session entity types in the specified session.',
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
    .output(GoogleCloudDialogflowCxV3beta1ListSessionEntityTypesResponseSchema),
  postV3beta1ParentEntityTypes: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/entityTypes',
      tags: ['projects'],
      description: 'Creates a session entity type.',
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
        languageCode: v.optional(v.string()),
        entities: v.optional(
          v.pipe(
            v.array(GoogleCloudDialogflowCxV3beta1EntityTypeEntitySchema),
            v.description(
              'Required. The collection of entities to override or supplement the custom entity type.',
            ),
          ),
        ),
        entityOverrideMode: v.optional(
          v.pipe(
            v.picklist([
              'ENTITY_OVERRIDE_MODE_UNSPECIFIED',
              'ENTITY_OVERRIDE_MODE_OVERRIDE',
              'ENTITY_OVERRIDE_MODE_SUPPLEMENT',
            ]),
            v.description(
              'Required. Indicates whether the additional data should override or supplement the custom entity type definition.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. The unique identifier of the session entity type. Format: `projects//locations//agents//sessions//entityTypes/` or `projects//locations//agents//environments//sessions//entityTypes/`. If `Environment ID` is not specified, we assume default 'draft' environment.",
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1SessionEntityTypeSchema),
  getV3beta1ParentEnvironments: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/environments',
      tags: ['projects'],
      description: 'Returns the list of all environments in the specified Agent.',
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
    .output(GoogleCloudDialogflowCxV3beta1ListEnvironmentsResponseSchema),
  postV3beta1ParentEnvironments: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/environments',
      tags: ['projects'],
      description:
        'Creates an Environment in the specified Agent. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: An empty [Struct message](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#struct) - `response`: Environment',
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
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The human-readable description of the environment. The maximum length is 500 characters. If exceeded, the request is rejected.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human-readable name of the environment (unique in an agent). Limit of 64 characters.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the environment. Format: `projects//locations//agents//environments/`.',
            ),
          ),
        ),
        testCasesConfig: v.optional(GoogleCloudDialogflowCxV3beta1EnvironmentTestCasesConfigSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Update time of this environment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        versionConfigs: v.optional(
          v.pipe(
            v.array(GoogleCloudDialogflowCxV3beta1EnvironmentVersionConfigSchema),
            v.description(
              'A list of configurations for flow versions. You should include version configs for all flows that are reachable from `Start Flow` in the agent. Otherwise, an error will be returned.',
            ),
          ),
        ),
        webhookConfig: v.optional(GoogleCloudDialogflowCxV3beta1EnvironmentWebhookConfigSchema),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV3beta1ParentExperiments: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/experiments',
      tags: ['projects'],
      description: 'Returns the list of all experiments in the specified Environment.',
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
    .output(GoogleCloudDialogflowCxV3beta1ListExperimentsResponseSchema),
  postV3beta1ParentExperiments: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/experiments',
      tags: ['projects'],
      description: 'Creates an Experiment in the specified Environment.',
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
          v.pipe(v.string(), v.description('Creation time of this experiment.')),
        ),
        definition: v.optional(GoogleCloudDialogflowCxV3beta1ExperimentDefinitionSchema),
        description: v.optional(
          v.pipe(v.string(), v.description('The human-readable description of the experiment.')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human-readable name of the experiment (unique in an environment). Limit of 64 characters.',
            ),
          ),
        ),
        endTime: v.optional(v.pipe(v.string(), v.description('End time of this experiment.'))),
        experimentLength: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Maximum number of days to run the experiment. If auto-rollout is not enabled, default value and maximum will be 30 days. If auto-rollout is enabled, default value and maximum will be 6 days.',
            ),
          ),
        ),
        lastUpdateTime: v.optional(
          v.pipe(v.string(), v.description('Last update time of this experiment.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the experiment. Format: projects//locations//agents//environments//experiments/..',
            ),
          ),
        ),
        result: v.optional(GoogleCloudDialogflowCxV3beta1ExperimentResultSchema),
        rolloutConfig: v.optional(GoogleCloudDialogflowCxV3beta1RolloutConfigSchema),
        rolloutFailureReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason why rollout has failed. Should only be set when state is ROLLOUT_FAILED.',
            ),
          ),
        ),
        rolloutState: v.optional(GoogleCloudDialogflowCxV3beta1RolloutStateSchema),
        startTime: v.optional(v.pipe(v.string(), v.description('Start time of this experiment.'))),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'DRAFT', 'RUNNING', 'DONE', 'ROLLOUT_FAILED']),
            v.description(
              'The current state of the experiment. Transition triggered by Experiments.StartExperiment: DRAFT->RUNNING. Transition triggered by Experiments.CancelExperiment: DRAFT->DONE or RUNNING->DONE.',
            ),
          ),
        ),
        variantsHistory: v.optional(
          v.pipe(
            v.array(GoogleCloudDialogflowCxV3beta1VariantsHistorySchema),
            v.description('The history of updates to the experiment variants.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1ExperimentSchema),
  getV3beta1ParentFlows: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/flows',
      tags: ['projects'],
      description: 'Returns the list of all flows in the specified agent.',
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
        languageCode: v.optional(v.string()),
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
    .output(GoogleCloudDialogflowCxV3beta1ListFlowsResponseSchema),
  postV3beta1ParentFlows: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/flows',
      tags: ['projects'],
      description:
        'Creates a flow in the specified agent. Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).',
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
        languageCode: v.optional(v.string()),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the flow. The maximum length is 500 characters. If exceeded, the request is rejected.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Required. The human-readable name of the flow.')),
        ),
        eventHandlers: v.optional(
          v.pipe(
            v.array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema),
            v.description(
              "A flow's event handlers serve two purposes: * They are responsible for handling events (e.g. no match, webhook errors) in the flow. * They are inherited by every page's event handlers, which can be used to handle common events regardless of the current page. Event handlers defined in the page have higher priority than those defined in the flow. Unlike transition_routes, these handlers are evaluated on a first-match basis. The first one that matches the event get executed, with the rest being ignored.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the flow. Format: `projects//locations//agents//flows/`.',
            ),
          ),
        ),
        nluSettings: v.optional(GoogleCloudDialogflowCxV3beta1NluSettingsSchema),
        transitionRouteGroups: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "A flow's transition route group serve two purposes: * They are responsible for matching the user's first utterances in the flow. * They are inherited by every page's transition route groups. Transition route groups defined in the page have higher priority than those defined in the flow. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
            ),
          ),
        ),
        transitionRoutes: v.optional(
          v.pipe(
            v.array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema),
            v.description(
              'A flow\'s transition routes serve two purposes: * They are responsible for matching the user\'s first utterances in the flow. * They are inherited by every page\'s transition routes and can support use cases such as the user saying "help" or "can I talk to a human?", which can be handled in a common way regardless of the current page. Transition routes defined in the page have higher priority than those defined in the flow. TransitionRoutes are evalauted in the following order: * TransitionRoutes with intent specified. * TransitionRoutes with only condition specified. TransitionRoutes with intent specified are inherited by pages in the flow.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1FlowSchema),
  postV3beta1ParentFlowsImport: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/flows:import',
      tags: ['projects'],
      description:
        'Imports the specified flow to the specified agent from a binary file. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: An empty [Struct message](https://developers.google.com/protocol-buffers/docs/reference/google.protobuf#struct) - `response`: ImportFlowResponse Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).',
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
        flowContent: v.optional(
          v.pipe(v.string(), v.description('Uncompressed raw byte content for flow.')),
        ),
        flowUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import flow from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
            ),
          ),
        ),
        importOption: v.optional(
          v.pipe(
            v.picklist(['IMPORT_OPTION_UNSPECIFIED', 'KEEP', 'FALLBACK']),
            v.description('Flow import mode. If not specified, `KEEP` is assumed.'),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV3beta1ParentIntents: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/intents',
      tags: ['projects'],
      description: 'Returns the list of all intents in the specified agent.',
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
        intentView: v.optional(
          v.picklist(['INTENT_VIEW_UNSPECIFIED', 'INTENT_VIEW_PARTIAL', 'INTENT_VIEW_FULL']),
        ),
        languageCode: v.optional(v.string()),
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
    .output(GoogleCloudDialogflowCxV3beta1ListIntentsResponseSchema),
  postV3beta1ParentIntents: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/intents',
      tags: ['projects'],
      description:
        'Creates an intent in the specified agent. Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).',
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
        languageCode: v.optional(v.string()),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Human readable description for better understanding an intent like its scope, content, result etc. Maximum character limit: 140 characters.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human-readable name of the intent, unique within the agent.',
            ),
          ),
        ),
        isFallback: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether this is a fallback intent. Currently only default fallback intent is allowed in the agent, which is added upon agent creation. Adding training phrases to fallback intent is useful in the case of requests that are mistakenly matched, since training phrases assigned to fallback intents act as negative examples that triggers no-match event.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'The key/value metadata to label an intent. Labels can contain lowercase letters, digits and the symbols \'-\' and \'_\'. International characters are allowed, including letters from unicase alphabets. Keys must start with a letter. Keys and values can be no longer than 63 characters and no more than 128 bytes. Prefix "sys-" is reserved for Dialogflow defined labels. Currently allowed Dialogflow defined labels include: * sys-head * sys-contextual The above labels do not require value. "sys-head" means the intent is a head intent. "sys-contextual" means the intent is a contextual intent.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the intent. Required for the Intents.UpdateIntent method. Intents.CreateIntent populates the name automatically. Format: `projects//locations//agents//intents/`.',
            ),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.array(GoogleCloudDialogflowCxV3beta1IntentParameterSchema),
            v.description('The collection of parameters associated with the intent.'),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The priority of this intent. Higher numbers represent higher priorities. - If the supplied value is unspecified or 0, the service translates the value to 500,000, which corresponds to the `Normal` priority in the console. - If the supplied value is negative, the intent is ignored in runtime detect intent requests.',
            ),
          ),
        ),
        trainingPhrases: v.optional(
          v.pipe(
            v.array(GoogleCloudDialogflowCxV3beta1IntentTrainingPhraseSchema),
            v.description(
              'The collection of training phrases the agent is trained on to identify the intent.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1IntentSchema),
  getV3beta1ParentPages: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/pages',
      tags: ['projects'],
      description: 'Returns the list of all pages in the specified flow.',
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
        languageCode: v.optional(v.string()),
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
    .output(GoogleCloudDialogflowCxV3beta1ListPagesResponseSchema),
  postV3beta1ParentPages: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/pages',
      tags: ['projects'],
      description: 'Creates a page in the specified flow.',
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
        languageCode: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The human-readable name of the page, unique within the flow.'),
          ),
        ),
        entryFulfillment: v.optional(GoogleCloudDialogflowCxV3beta1FulfillmentSchema),
        eventHandlers: v.optional(
          v.pipe(
            v.array(GoogleCloudDialogflowCxV3beta1EventHandlerSchema),
            v.description(
              'Handlers associated with the page to handle events such as webhook errors, no match or no input.',
            ),
          ),
        ),
        form: v.optional(GoogleCloudDialogflowCxV3beta1FormSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the page. Required for the Pages.UpdatePage method. Pages.CreatePage populates the name automatically. Format: `projects//locations//agents//flows//pages/`.',
            ),
          ),
        ),
        transitionRouteGroups: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Ordered list of `TransitionRouteGroups` associated with the page. Transition route groups must be unique within a page. * If multiple transition routes within a page scope refer to the same intent, then the precedence order is: page's transition route -> page's transition route group -> flow's transition routes. * If multiple transition route groups within a page contain the same intent, then the first group in the ordered list takes precedence. Format:`projects//locations//agents//flows//transitionRouteGroups/`.",
            ),
          ),
        ),
        transitionRoutes: v.optional(
          v.pipe(
            v.array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema),
            v.description(
              'A list of transitions for the transition rules of this page. They route the conversation to another page in the same flow, or another flow. When we are in a certain page, the TransitionRoutes are evalauted in the following order: * TransitionRoutes defined in the page with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in flow with intent specified. * TransitionRoutes defined in the transition route groups with intent specified. * TransitionRoutes defined in the page with only condition specified. * TransitionRoutes defined in the transition route groups with only condition specified.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1PageSchema),
  getV3beta1ParentResults: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/results',
      tags: ['projects'],
      description: 'Fetches a list of results for a given test case.',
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
    .output(GoogleCloudDialogflowCxV3beta1ListTestCaseResultsResponseSchema),
  getV3beta1ParentSecuritySettings: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/securitySettings',
      tags: ['projects'],
      description: 'Returns the list of all security settings in the specified location.',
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
    .output(GoogleCloudDialogflowCxV3beta1ListSecuritySettingsResponseSchema),
  postV3beta1ParentSecuritySettings: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/securitySettings',
      tags: ['projects'],
      description: 'Create security settings in the specified location.',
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
        audioExportSettings: v.optional(
          GoogleCloudDialogflowCxV3beta1SecuritySettingsAudioExportSettingsSchema,
        ),
        deidentifyTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "[DLP](https://cloud.google.com/dlp/docs) deidentify template name. Use this template to define de-identification configuration for the content. The `DLP De-identify Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, Dialogflow replaces sensitive info with `[redacted]` text. The template name will have one of the following formats: `projects//locations//deidentifyTemplates/` OR `organizations//locations//deidentifyTemplates/` Note: `deidentify_template` must be located in the same region as the `SecuritySettings`.",
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human-readable name of the security settings, unique within the location.',
            ),
          ),
        ),
        insightsExportSettings: v.optional(
          GoogleCloudDialogflowCxV3beta1SecuritySettingsInsightsExportSettingsSchema,
        ),
        inspectTemplate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "[DLP](https://cloud.google.com/dlp/docs) inspect template name. Use this template to define inspect base settings. The `DLP Inspect Templates Reader` role is needed on the Dialogflow service identity service account (has the form `service-PROJECT_NUMBER@gcp-sa-dialogflow.iam.gserviceaccount.com`) for your agent's project. If empty, we use the default DLP inspect config. The template name will have one of the following formats: `projects//locations//inspectTemplates/` OR `organizations//locations//inspectTemplates/` Note: `inspect_template` must be located in the same region as the `SecuritySettings`.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource name of the settings. Required for the SecuritySettingsService.UpdateSecuritySettings method. SecuritySettingsService.CreateSecuritySettings populates the name automatically. Format: `projects//locations//securitySettings/`.',
            ),
          ),
        ),
        purgeDataTypes: v.optional(
          v.pipe(
            v.array(v.picklist(['PURGE_DATA_TYPE_UNSPECIFIED', 'DIALOGFLOW_HISTORY'])),
            v.description(
              'List of types of data to remove when retention settings triggers purge.',
            ),
          ),
        ),
        redactionScope: v.optional(
          v.pipe(
            v.picklist(['REDACTION_SCOPE_UNSPECIFIED', 'REDACT_DISK_STORAGE']),
            v.description(
              'Defines the data for which Dialogflow applies redaction. Dialogflow does not redact data that it does not have access to – for example, Cloud logging.',
            ),
          ),
        ),
        redactionStrategy: v.optional(
          v.pipe(
            v.picklist(['REDACTION_STRATEGY_UNSPECIFIED', 'REDACT_WITH_SERVICE']),
            v.description('Strategy that defines how we do redaction.'),
          ),
        ),
        retentionWindowDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "Retains data in interaction logging for the specified number of days. This does not apply to Cloud logging, which is owned by the user - not Dialogflow. User must set a value lower than Dialogflow's default 365d TTL (30 days for Agent Assist traffic), higher value will be ignored and use default. Setting a value higher than that has no effect. A missing value or setting to 0 also means we use default TTL.",
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1SecuritySettingsSchema),
  getV3beta1ParentTestCases: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/testCases',
      tags: ['projects'],
      description: 'Fetches a list of test cases for a given agent.',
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
        view: v.optional(v.picklist(['TEST_CASE_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1ListTestCasesResponseSchema),
  postV3beta1ParentTestCases: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/testCases',
      tags: ['projects'],
      description: 'Creates a test case for the given agent.',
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
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. When the test was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human-readable name of the test case, unique within the agent. Limit of 200 characters.',
            ),
          ),
        ),
        lastTestResult: v.optional(GoogleCloudDialogflowCxV3beta1TestCaseResultSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the test case. TestCases.CreateTestCase will populate the name automatically. Otherwise use format: `projects//locations//agents/ /testCases/`.',
            ),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Additional freeform notes about the test case. Limit of 400 characters.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Tags are short descriptions that users may apply to test cases for organizational and filtering purposes. Each tag should start with "#" and has a limit of 30 characters.',
            ),
          ),
        ),
        testCaseConversationTurns: v.optional(
          v.pipe(
            v.array(GoogleCloudDialogflowCxV3beta1ConversationTurnSchema),
            v.description(
              'The conversation turns uttered when the test case was created, in chronological order. These include the canonical set of agent utterances that should occur when the agent is working properly.',
            ),
          ),
        ),
        testConfig: v.optional(GoogleCloudDialogflowCxV3beta1TestConfigSchema),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1TestCaseSchema),
  postV3beta1ParentTestCasesBatchDelete: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/testCases:batchDelete',
      tags: ['projects'],
      description: 'Batch deletes test cases.',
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
        names: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. Format of test case names: `projects//locations/ /agents//testCases/`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV3beta1ParentTestCasesBatchRun: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/testCases:batchRun',
      tags: ['projects'],
      description:
        'Kicks off a batch run of test cases. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: BatchRunTestCasesMetadata - `response`: BatchRunTestCasesResponse',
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
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. If not set, draft environment is assumed. Format: `projects//locations//agents//environments/`.',
            ),
          ),
        ),
        testCases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Required. Format: `projects//locations//agents//testCases/`.'),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV3beta1ParentTestCasesExport: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/testCases:export',
      tags: ['projects'],
      description:
        'Exports the test cases under the agent to a Cloud Storage bucket or a local file. Filter can be applied to export a subset of test cases. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: ExportTestCasesMetadata - `response`: ExportTestCasesResponse',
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
        dataFormat: v.optional(
          v.pipe(
            v.picklist(['DATA_FORMAT_UNSPECIFIED', 'BLOB', 'JSON']),
            v.description(
              'The data format of the exported test cases. If not specified, `BLOB` is assumed.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The filter expression used to filter exported test cases, see [API Filtering](https://aip.dev/160). The expression is case insensitive and supports the following syntax: name = [OR name = ] ... For example: * "name = t1 OR name = t2" matches the test case with the exact resource name "t1" or "t2".',
            ),
          ),
        ),
        gcsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to export the test cases to. The format of this URI must be `gs:///`. If unspecified, the serialized test cases is returned inline. Dialogflow performs a write operation for the Cloud Storage object on the caller's behalf, so your request authentication must have write permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV3beta1ParentTestCasesImport: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/testCases:import',
      tags: ['projects'],
      description:
        "Imports the test cases from a Cloud Storage bucket or a local file. It always creates new test cases and won't overwrite any existing ones. The provided ID in the imported test case is neglected. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: ImportTestCasesMetadata - `response`: ImportTestCasesResponse",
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
        content: v.optional(
          v.pipe(v.string(), v.description('Uncompressed raw byte content for test cases.')),
        ),
        gcsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The [Google Cloud Storage](https://cloud.google.com/storage/docs/) URI to import test cases from. The format of this URI must be `gs:///`. Dialogflow performs a read operation for the Cloud Storage object on the caller's behalf, so your request authentication must have read permissions for the object. For more information, see [Dialogflow access control](https://cloud.google.com/dialogflow/cx/docs/concept/access-control#storage).",
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV3beta1ParentTransitionRouteGroups: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/transitionRouteGroups',
      tags: ['projects'],
      description: 'Returns the list of all transition route groups in the specified flow.',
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
        languageCode: v.optional(v.string()),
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
    .output(GoogleCloudDialogflowCxV3beta1ListTransitionRouteGroupsResponseSchema),
  postV3beta1ParentTransitionRouteGroups: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/transitionRouteGroups',
      tags: ['projects'],
      description:
        'Creates an TransitionRouteGroup in the specified flow. Note: You should always train a flow prior to sending it queries. See the [training documentation](https://cloud.google.com/dialogflow/cx/docs/concept/training).',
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
        languageCode: v.optional(v.string()),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human-readable name of the transition route group, unique within the flow. The display name can be no longer than 30 characters.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the transition route group. TransitionRouteGroups.CreateTransitionRouteGroup populates the name automatically. Format: `projects//locations//agents//flows//transitionRouteGroups/`.',
            ),
          ),
        ),
        transitionRoutes: v.optional(
          v.pipe(
            v.array(GoogleCloudDialogflowCxV3beta1TransitionRouteSchema),
            v.description('Transition routes associated with the TransitionRouteGroup.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1TransitionRouteGroupSchema),
  getV3beta1ParentVersions: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/versions',
      tags: ['projects'],
      description: 'Returns the list of all versions in the specified Flow.',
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
    .output(GoogleCloudDialogflowCxV3beta1ListVersionsResponseSchema),
  postV3beta1ParentVersions: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/versions',
      tags: ['projects'],
      description:
        'Creates a Version in the specified Flow. This method is a [long-running operation](https://cloud.google.com/dialogflow/cx/docs/how/long-running-operation). The returned `Operation` type has the following method-specific fields: - `metadata`: CreateVersionOperationMetadata - `response`: Version',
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
            v.description('Output only. Create time of the version.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the version. The maximum length is 500 characters. If exceeded, the request is rejected.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human-readable name of the version. Limit of 64 characters.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Format: projects//locations//agents//flows//versions/. Version ID is a self-increasing number generated by Dialogflow upon version creation.',
            ),
          ),
        ),
        nluSettings: v.optional(GoogleCloudDialogflowCxV3beta1NluSettingsSchema),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'FAILED']),
            v.description(
              'Output only. The state of this version. This field is read-only and cannot be set by create and update methods.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV3beta1ParentWebhooks: oc
    .route({
      method: 'GET',
      path: '/v3beta1/{parent}/webhooks',
      tags: ['projects'],
      description: 'Returns the list of all webhooks in the specified agent.',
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
    .output(GoogleCloudDialogflowCxV3beta1ListWebhooksResponseSchema),
  postV3beta1ParentWebhooks: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{parent}/webhooks',
      tags: ['projects'],
      description: 'Creates a webhook in the specified agent.',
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
        disabled: v.optional(
          v.pipe(v.boolean(), v.description('Indicates whether the webhook is disabled.')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The human-readable name of the webhook, unique within the agent.',
            ),
          ),
        ),
        genericWebService: v.optional(GoogleCloudDialogflowCxV3beta1WebhookGenericWebServiceSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the webhook. Required for the Webhooks.UpdateWebhook method. Webhooks.CreateWebhook populates the name automatically. Format: `projects//locations//agents//webhooks/`.',
            ),
          ),
        ),
        serviceDirectory: v.optional(
          GoogleCloudDialogflowCxV3beta1WebhookServiceDirectoryConfigSchema,
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Webhook execution timeout. Execution is considered failed if Dialogflow doesn't receive a response from webhook at the end of the timeout period. Defaults to 5 seconds, maximum allowed timeout is 30 seconds.",
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1WebhookSchema),
  postV3beta1SessionDetectIntent: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{session}:detectIntent',
      tags: ['projects'],
      description:
        'Processes a natural language query and returns structured, actionable data as a result. This method is not idempotent, because it may cause session entity types to be updated, which in turn might affect results of future queries. Note: Always use agent versions for production traffic. See [Versions and environments](https://cloud.google.com/dialogflow/cx/docs/concept/version).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        session: v.string(),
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
        outputAudioConfig: v.optional(GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema),
        queryInput: v.optional(GoogleCloudDialogflowCxV3beta1QueryInputSchema),
        queryParams: v.optional(GoogleCloudDialogflowCxV3beta1QueryParametersSchema),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1DetectIntentResponseSchema),
  postV3beta1SessionFulfillIntent: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{session}:fulfillIntent',
      tags: ['projects'],
      description:
        'Fulfills a matched intent returned by MatchIntent. Must be called after MatchIntent, with input from MatchIntentResponse. Otherwise, the behavior is undefined.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        session: v.string(),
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
        match: v.optional(GoogleCloudDialogflowCxV3beta1MatchSchema),
        matchIntentRequest: v.optional(GoogleCloudDialogflowCxV3beta1MatchIntentRequestSchema),
        outputAudioConfig: v.optional(GoogleCloudDialogflowCxV3beta1OutputAudioConfigSchema),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1FulfillIntentResponseSchema),
  postV3beta1SessionMatchIntent: oc
    .route({
      method: 'POST',
      path: '/v3beta1/{session}:matchIntent',
      tags: ['projects'],
      description: "Returns preliminary intent match results, doesn't change the session status.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        session: v.string(),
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
        persistParameterChanges: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Persist session parameter changes from `query_params`.'),
          ),
        ),
        queryInput: v.optional(GoogleCloudDialogflowCxV3beta1QueryInputSchema),
        queryParams: v.optional(GoogleCloudDialogflowCxV3beta1QueryParametersSchema),
      }),
    )
    .output(GoogleCloudDialogflowCxV3beta1MatchIntentResponseSchema),
}
