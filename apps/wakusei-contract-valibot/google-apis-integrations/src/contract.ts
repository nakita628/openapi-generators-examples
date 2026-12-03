import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  EnterpriseCrmEventbusProtoEventParametersSchema,
  EnterpriseCrmEventbusProtoTeardownSchema,
  EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
  EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema,
  EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema,
  EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema,
  EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema,
  GoogleCloudIntegrationsV1alphaAuthConfigSchema,
  GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema,
  GoogleCloudIntegrationsV1alphaCertificateSchema,
  GoogleCloudIntegrationsV1alphaClientCertificateSchema,
  GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema,
  GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema,
  GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema,
  GoogleCloudIntegrationsV1alphaCredentialSchema,
  GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema,
  GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema,
  GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema,
  GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema,
  GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema,
  GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema,
  GoogleCloudIntegrationsV1alphaGetClientResponseSchema,
  GoogleCloudIntegrationsV1alphaIntegrationParameterSchema,
  GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
  GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema,
  GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema,
  GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema,
  GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema,
  GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema,
  GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema,
  GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema,
  GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema,
  GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema,
  GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema,
  GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema,
  GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema,
  GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema,
  GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema,
  GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema,
  GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema,
  GoogleCloudIntegrationsV1alphaSfdcChannelSchema,
  GoogleCloudIntegrationsV1alphaSfdcInstanceSchema,
  GoogleCloudIntegrationsV1alphaSuspensionSchema,
  GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema,
  GoogleCloudIntegrationsV1alphaTaskConfigSchema,
  GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema,
  GoogleCloudIntegrationsV1alphaTriggerConfigSchema,
  GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema,
  GoogleCloudIntegrationsV1alphaValueTypeSchema,
  GoogleProtobufEmptySchema,
} from './components'

export const contract = {
  getV1CallbackGenerateToken: oc
    .route({
      method: 'GET',
      path: '/v1/callback:generateToken',
      tags: ['callback'],
      description:
        "Receives the auth code and auth config id to combine that with the client id and secret to retrieve access tokens from the token endpoint. Returns either a success or error message when it's done.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
        code: v.optional(v.string()),
        gcpProjectId: v.optional(v.string()),
        product: v.optional(v.picklist(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY'])),
        redirectUri: v.optional(v.string()),
        state: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema),
  getV1ConnectorPlatformRegionsEnumerate: oc
    .route({
      method: 'GET',
      path: '/v1/connectorPlatformRegions:enumerate',
      tags: ['connectorPlatformRegions'],
      description: 'Enumerates the regions for which Connector Platform is provisioned.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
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
    .output(GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema),
  postV1IntegrationVersionTakeoverEditLock: oc
    .route({
      method: 'POST',
      path: '/v1/{integrationVersion}:takeoverEditLock',
      tags: ['projects'],
      description:
        'Clears the `locked_by` and `locked_at_timestamp`in the DRAFT version of this integration. It then performs the same action as the CreateDraftIntegrationVersion (i.e., copies the DRAFT version of the integration as a SNAPSHOT and then creates a new DRAFT version with the `locked_by` set to the `user_taking_over` and the `locked_at_timestamp` set to the current timestamp). Both the `locked_by` and `user_taking_over` are notified via email about the takeover. This RPC throws an exception if the integration is not in DRAFT status or if the `locked_by` and `locked_at_timestamp` fields are not set.The TakeoverEdit lock is treated the same as an edit of the integration, and hence shares ACLs with edit. Audit fields updated include last_modified_timestamp, last_modified_by.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        integrationVersion: v.string(),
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
    .output(GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema),
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        "Gets an sfdc channel. If the channel doesn't exist, Code.NOT_FOUND exception will be thrown.",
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
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Deletes an sfdc channel.',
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
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Updates an sfdc channel. Updates the sfdc channel in spanner. Returns the sfdc channel.',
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
        'clientCertificate.passphrase': v.optional(v.string()),
        'clientCertificate.sslCertificate': v.optional(v.string()),
        channelTopic: v.optional(
          v.pipe(
            v.string(),
            v.description('The Channel topic defined by salesforce once an channel is opened'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the channel is created'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the channel was deleted. Empty if not deleted.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The description for this channel')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Client level unique name/alias to easily reference a channel.'),
          ),
        ),
        isActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
            ),
          ),
        ),
        lastReplayId: v.optional(
          v.pipe(v.string(), v.description('Last sfdc messsage replay id for channel')),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the channel was last updated'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema),
  postV1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:cancel',
      tags: ['projects'],
      description: 'Cancellation of an execution',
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
    .output(GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema),
  getV1NameDownload: oc
    .route({
      method: 'GET',
      path: '/v1/{name}:download',
      tags: ['projects'],
      description:
        'Downloads an integration. Retrieves the `IntegrationVersion` for a given `integration_id` and returns the response as a string.',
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
        fileFormat: v.optional(v.picklist(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML'])),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema),
  postV1NameExecute: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:execute',
      tags: ['projects'],
      description:
        'Executes integrations synchronously by passing the trigger id in the request body. The request is not returned until the requested executions are either fulfilled or experienced an error. If the integration name is not specified (passing `-`), all of the associated integration under the given trigger_id will be executed. Otherwise only the specified integration for the given `trigger_id` is executed. This is helpful for execution the integration from UI.',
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
        doNotPropagateError: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Flag to determine how to should propagate errors. If this flag is set to be true, it will not throw an exception. Instead, it will return a {@link ExecuteIntegrationsResponse} with an execution id and error messages as PostWithTriggerIdExecutionException in {@link EventParameters}. The flag is set to be false by default.',
            ),
          ),
        ),
        executionId: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. The id of the ON_HOLD execution to be resumed.'),
          ),
        ),
        inputParameters: v.optional(
          v.pipe(
            v.record(v.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema),
            v.description('Optional. Input parameters used by integration execution.'),
          ),
        ),
        parameterEntries: v.optional(
          v.pipe(
            v.array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema),
            v.description(
              'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
            ),
          ),
        ),
        parameters: v.optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
            ),
          ),
        ),
        triggerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id). The trigger_id is in the format of `api_trigger/TRIGGER_NAME`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema),
  postV1NameLift: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:lift',
      tags: ['projects'],
      description:
        '* Lifts suspension for advanced suspension task. Fetch corresponding suspension with provided suspension Id, resolve suspension, and set up suspension result for the Suspension Task.',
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
        suspensionResult: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User passed in suspension result and will be used to control workflow execution branching behavior by setting up corresponnding edge condition with suspension result. For example, if you want to lift the suspension, you can pass "Approved", or if you want to reject the suspension and terminate workfloe execution, you can pass "Rejected" and terminate the workflow execution with configuring the edge condition.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema),
  postV1NamePublish: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:publish',
      tags: ['projects'],
      description:
        'This RPC throws an exception if the integration is in ARCHIVED or ACTIVE state. This RPC throws an exception if the version being published is DRAFT, and if the `locked_by` user is not the same as the user performing the Publish. Audit fields updated include last_published_timestamp, last_published_by, last_modified_timestamp, last_modified_by. Any existing lock is on this integration is released.',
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
    .output(GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema),
  postV1NameResolve: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:resolve',
      tags: ['projects'],
      description:
        '* Resolves (lifts/rejects) any number of suspensions. If the integration is already running, only the status of the suspension is updated. Otherwise, the suspended integration will begin execution again.',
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
        suspension: v.optional(GoogleCloudIntegrationsV1alphaSuspensionSchema),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema),
  postV1NameSchedule: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:schedule',
      tags: ['projects'],
      description:
        'Schedules an integration for execution by passing the trigger id and the scheduled time in the request body.',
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
        inputParameters: v.optional(
          v.pipe(
            v.record(v.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema),
            v.description('Optional. Input parameters used by integration execution.'),
          ),
        ),
        parameterEntries: v.optional(
          v.pipe(
            v.array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema),
            v.description(
              'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
            ),
          ),
        ),
        parameters: v.optional(EnterpriseCrmEventbusProtoEventParametersSchema),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
            ),
          ),
        ),
        scheduleTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time that the integration should be executed. If the time is less or equal to the current time, the integration is executed immediately.',
            ),
          ),
        ),
        triggerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id)',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema),
  postV1NameTest: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:test',
      tags: ['projects'],
      description: 'Execute the integration in draft state',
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
        clientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. This is used to identify the client on whose behalf the event will be executed.',
            ),
          ),
        ),
        deadlineSecondsTime: v.optional(
          v.pipe(v.string(), v.description('Optional. custom deadline of the rpc')),
        ),
        inputParameters: v.optional(
          v.pipe(
            v.record(v.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema),
            v.description('Optional. Input parameters used during integration execution.'),
          ),
        ),
        integrationVersion: v.optional(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema),
        parameters: v.optional(EnterpriseCrmFrontendsEventbusProtoEventParametersSchema),
        testMode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Can be specified in the event request, otherwise false (default). If true, enables tasks with condition "test_mode = true". If false, disables tasks with condition "test_mode = true" if global test mode (set by platform) is also false {@link EventBusConfig}.',
            ),
          ),
        ),
        triggerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema),
  postV1NameUnpublish: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:unpublish',
      tags: ['projects'],
      description:
        'Sets the status of the ACTIVE integration to SNAPSHOT with a new tag "PREVIOUSLY_PUBLISHED" after validating it. The "HEAD" and "PUBLISH_REQUESTED" tags do not change. This RPC throws an exception if the version being snapshot is not ACTIVE. Audit fields added include action, action_by, action_timestamp.',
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
  postV1ParentAppsScriptProjects: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/appsScriptProjects',
      tags: ['projects'],
      description: 'Creates an Apps Script project.',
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
        appsScriptProject: v.optional(
          v.pipe(v.string(), v.description('The name of the Apps Script project to be created.')),
        ),
        authConfigId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The auth config id necessary to fetch the necessary credentials to create the project for external clients',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema),
  postV1ParentAppsScriptProjectsLink: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/appsScriptProjects:link',
      tags: ['projects'],
      description: 'Links a existing Apps Script project.',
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
        scriptId: v.optional(
          v.pipe(v.string(), v.description('The id of the Apps Script project to be linked.')),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema),
  getV1ParentAuthConfigs: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/authConfigs',
      tags: ['projects'],
      description:
        'Lists all auth configs that match the filter. Restrict to auth configs belong to the current client only.',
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
        readMask: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema),
  postV1ParentAuthConfigs: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/authConfigs',
      tags: ['projects'],
      description:
        'Creates an auth config record. Fetch corresponding credentials for specific auth types, e.g. access token for OAuth 2.0, JWT token for JWT. Encrypt the auth config with Cloud KMS and store the encrypted credentials in Spanner. Returns the encrypted auth config.',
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
        'clientCertificate.encryptedPrivateKey': v.optional(v.string()),
        'clientCertificate.passphrase': v.optional(v.string()),
        'clientCertificate.sslCertificate': v.optional(v.string()),
        certificateId: v.optional(
          v.pipe(v.string(), v.description('Certificate id for client certificate')),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the auth config is created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creatorEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The creator's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
            ),
          ),
        ),
        credentialType: v.optional(
          v.pipe(
            v.picklist([
              'CREDENTIAL_TYPE_UNSPECIFIED',
              'USERNAME_AND_PASSWORD',
              'API_KEY',
              'OAUTH2_AUTHORIZATION_CODE',
              'OAUTH2_IMPLICIT',
              'OAUTH2_CLIENT_CREDENTIALS',
              'OAUTH2_RESOURCE_OWNER_CREDENTIALS',
              'JWT',
              'AUTH_TOKEN',
              'SERVICE_ACCOUNT',
              'CLIENT_CERTIFICATE_ONLY',
              'OIDC_TOKEN',
            ]),
            v.description('Credential type of the encrypted credential.'),
          ),
        ),
        decryptedCredential: v.optional(GoogleCloudIntegrationsV1alphaCredentialSchema),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the auth config.')),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('The name of the auth config.'))),
        encryptedCredential: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Auth credential encrypted by Cloud KMS. Can be decrypted as Credential with proper KMS key.',
            ),
          ),
        ),
        expiryNotificationDuration: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'User can define the time to receive notification after which the auth config becomes invalid. Support up to 30 days. Support granularity in hours.',
            ),
          ),
        ),
        lastModifierEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource name of the SFDC instance projects/{project}/locations/{location}/authConfigs/{authConfig}.',
            ),
          ),
        ),
        overrideValidTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User provided expiry time to override. For the example of Salesforce, username/password credentials can be valid for 6 months depending on the instance settings.',
            ),
          ),
        ),
        reason: v.optional(
          v.pipe(v.string(), v.description('The reason / details of the current status.')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'VALID',
              'INVALID',
              'SOFT_DELETED',
              'EXPIRED',
              'UNAUTHORIZED',
              'UNSUPPORTED',
            ]),
            v.description('The status of the auth config.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp when the auth config is modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        validTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The time until the auth config is valid. Empty or max value is considered the auth config won't expire.",
            ),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            v.picklist(['AUTH_CONFIG_VISIBILITY_UNSPECIFIED', 'PRIVATE', 'CLIENT_VISIBLE']),
            v.description('The visibility of the auth config.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaAuthConfigSchema),
  getV1ParentCertificates: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/certificates',
      tags: ['projects'],
      description:
        'List all the certificates that match the filter. Restrict to certificate of current client only.',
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
        readMask: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema),
  postV1ParentCertificates: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/certificates',
      tags: ['projects'],
      description:
        'Creates a new certificate. The certificate will be registered to the trawler service and will be encrypted using cloud KMS and stored in Spanner Returns the certificate.',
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
        certificateStatus: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'EXPIRED']),
            v.description('Status of the certificate'),
          ),
        ),
        credentialId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. Credential id that will be used to register with trawler INTERNAL_ONLY',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the certificate')),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Name of the certificate'))),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Auto generated primary key'),
            v.metadata({ readOnly: true }),
          ),
        ),
        rawCertificate: v.optional(GoogleCloudIntegrationsV1alphaClientCertificateSchema),
        requestorId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Immutable. Requestor ID to be used to register certificate with trawler',
            ),
          ),
        ),
        validEndTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp after which certificate will expire'),
            v.metadata({ readOnly: true }),
          ),
        ),
        validStartTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The timestamp after which certificate will be valid'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaCertificateSchema),
  getV1ParentClientmetadata: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/clientmetadata',
      tags: ['projects'],
      description: 'Gets the metadata info for the requested client',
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
    .output(GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema),
  getV1ParentClients: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/clients',
      tags: ['projects'],
      description: 'Gets the client configuration for the given project and location resource name',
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
    .output(GoogleCloudIntegrationsV1alphaGetClientResponseSchema),
  postV1ParentClientsDeprovision: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/clients:deprovision',
      tags: ['projects'],
      description:
        'Perform the deprovisioning steps to disable a user GCP project to use IP and purge all related data in a wipeout-compliant way.',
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
    .output(GoogleProtobufEmptySchema),
  postV1ParentClientsProvision: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/clients:provision',
      tags: ['projects'],
      description:
        'Perform the provisioning steps to enable a user GCP project to use IP. If GCP project already registered on IP end via Apigee Integration, provisioning will fail.',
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
        cloudKmsConfig: v.optional(GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema),
        createSampleWorkflows: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Indicates if sample workflow should be created along with provisioning',
            ),
          ),
        ),
        provisionGmek: v.optional(
          v.pipe(v.boolean(), v.description('Optional. Indicates provision with GMEK or CMEK')),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV1ParentClientsSwitch: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/clients:switch',
      tags: ['projects'],
      description: 'Update client from GMEK to CMEK',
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
        cloudKmsConfig: v.optional(GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV1ParentCloudFunctions: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/cloudFunctions',
      tags: ['projects'],
      description: 'Creates an cloud function project.',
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
        functionName: v.optional(
          v.pipe(v.string(), v.description('The function name of CF to be created')),
        ),
        functionRegion: v.optional(
          v.pipe(v.string(), v.description('The function region of CF to be created')),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the id of the GCP project that the function will be created in.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema),
  getV1ParentConnections: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/connections',
      tags: ['projects'],
      description: 'Lists Connections in a given project and location.',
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
        orderBy: v.optional(v.string()),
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
    .output(GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema),
  getV1ParentExecutions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/executions',
      tags: ['projects'],
      description:
        'Lists the results of all the integration executions. The response includes the same information as the [execution log](https://cloud.google.com/application-integration/docs/viewing-logs) in the Integration UI.',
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
        'filterParams.customFilter': v.optional(v.string()),
        'filterParams.endTime': v.optional(v.string()),
        'filterParams.eventStatuses': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filterParams.executionId': v.optional(v.string()),
        'filterParams.parameterKey': v.optional(v.string()),
        'filterParams.parameterPairKey': v.optional(v.string()),
        'filterParams.parameterPairValue': v.optional(v.string()),
        'filterParams.parameterType': v.optional(v.string()),
        'filterParams.parameterValue': v.optional(v.string()),
        'filterParams.startTime': v.optional(v.string()),
        'filterParams.taskStatuses': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'filterParams.workflowName': v.optional(v.string()),
        orderBy: v.optional(v.string()),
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
        readMask: v.optional(v.string()),
        refreshAcl: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        truncateParams: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema),
  getV1ParentIntegrations: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/integrations',
      tags: ['projects'],
      description: 'Returns the list of all integrations in the specified project.',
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
        orderBy: v.optional(v.string()),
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
    .output(GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema),
  getV1ParentRuntimeActionSchemas: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/runtimeActionSchemas',
      tags: ['projects'],
      description:
        'Lists the JSON schemas for the inputs and outputs of actions, filtered by action name.',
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
    .output(GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema),
  getV1ParentRuntimeEntitySchemas: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/runtimeEntitySchemas',
      tags: ['projects'],
      description:
        'Lists the JSON schemas for the properties of runtime entities, filtered by entity name.',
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
    .output(GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema),
  getV1ParentSfdcChannels: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/sfdcChannels',
      tags: ['projects'],
      description:
        'Lists all sfdc channels that match the filter. Restrict to sfdc channels belonging to the current client only.',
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
        readMask: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema),
  postV1ParentSfdcChannels: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/sfdcChannels',
      tags: ['projects'],
      description:
        'Creates an sfdc channel record. Store the sfdc channel in Spanner. Returns the sfdc channel.',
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
        channelTopic: v.optional(
          v.pipe(
            v.string(),
            v.description('The Channel topic defined by salesforce once an channel is opened'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the channel is created'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the channel was deleted. Empty if not deleted.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The description for this channel')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Client level unique name/alias to easily reference a channel.'),
          ),
        ),
        isActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
            ),
          ),
        ),
        lastReplayId: v.optional(
          v.pipe(v.string(), v.description('Last sfdc messsage replay id for channel')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource name of the SFDC channel projects/{project}/locations/{location}/sfdcInstances/{sfdc_instance}/sfdcChannels/{sfdc_channel}.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the channel was last updated'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema),
  getV1ParentSfdcInstances: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/sfdcInstances',
      tags: ['projects'],
      description:
        'Lists all sfdc instances that match the filter. Restrict to sfdc instances belonging to the current client only.',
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
        readMask: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema),
  postV1ParentSfdcInstances: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/sfdcInstances',
      tags: ['projects'],
      description:
        'Creates an sfdc instance record. Store the sfdc instance in Spanner. Returns the sfdc instance.',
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
        authConfigId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of AuthConfigs that can be tried to open the channel to SFDC'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the instance is created'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleteTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the instance was deleted. Empty if not deleted.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the sfdc instance.')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('User selected unique name/alias to easily reference an instance.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource name of the SFDC instance projects/{project}/locations/{location}/sfdcInstances/{sfdcInstance}.',
            ),
          ),
        ),
        serviceAuthority: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL used for API calls after authentication (the login authority is configured within the referenced AuthConfig).',
            ),
          ),
        ),
        sfdcOrgId: v.optional(
          v.pipe(v.string(), v.description('The SFDC Org Id. This is defined in salesforce.')),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Time when the instance was last updated'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema),
  getV1ParentSuspensions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/suspensions',
      tags: ['projects'],
      description:
        '* Lists suspensions associated with a specific execution. Only those with permissions to resolve the relevant suspensions will be able to view them.',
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
        orderBy: v.optional(v.string()),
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
    .output(GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema),
  getV1ParentVersions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/versions',
      tags: ['projects'],
      description: 'Returns the list of all integration versions in the specified project.',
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
        fieldMask: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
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
    .output(GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema),
  postV1ParentVersions: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/versions',
      tags: ['projects'],
      description: 'Create a integration with a draft version in the specified project.',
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
        newIntegration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Auto-generated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        databasePersistencePolicy: v.optional(
          v.pipe(
            v.picklist([
              'DATABASE_PERSISTENCE_POLICY_UNSPECIFIED',
              'DATABASE_PERSISTENCE_DISABLED',
            ]),
            v.description(
              'Optional. Flag to disable database persistence for execution data, including event execution info, execution export info, execution metadata index and execution param index.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. The integration description.')),
        ),
        errorCatcherConfigs: v.optional(
          v.pipe(
            v.array(GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema),
            v.description(
              "Optional. Error Catch Task configuration for the integration. It's optional.",
            ),
          ),
        ),
        integrationParameters: v.optional(
          v.pipe(
            v.array(GoogleCloudIntegrationsV1alphaIntegrationParameterSchema),
            v.description(
              'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
            ),
          ),
        ),
        integrationParametersInternal: v.optional(
          EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema,
        ),
        lastModifierEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
            ),
          ),
        ),
        lockHolder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. The edit lock holder's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Auto-generated primary key.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        origin: v.optional(
          v.pipe(
            v.picklist([
              'UNSPECIFIED',
              'UI',
              'PIPER_V2',
              'PIPER_V3',
              'APPLICATION_IP_PROVISIONING',
            ]),
            v.description(
              'Optional. The origin that indicates where this integration is coming from.',
            ),
          ),
        ),
        parentTemplateId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The id of the template which was used to create this integration_version.',
            ),
          ),
        ),
        runAsServiceAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The run-as service account email, if set and auth config is not configured, that will be used to generate auth token to be used in Connector task, Rest caller task and Cloud function task.',
            ),
          ),
        ),
        snapshotNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. An increasing sequence that is set when a new snapshot is created. The last created snapshot can be identified by [workflow_name, org_id latest(snapshot_number)]. However, last created snapshot need not be same as the HEAD. So users should always use "HEAD" tag to identify the head.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'INTEGRATION_STATE_UNSPECIFIED',
              'DRAFT',
              'ACTIVE',
              'ARCHIVED',
              'SNAPSHOT',
            ]),
            v.description('Output only. User should not set it as an input.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['UNKNOWN', 'DRAFT', 'ACTIVE', 'ARCHIVED', 'SNAPSHOT']),
            v.description(
              'Output only. Generated by eventbus. User should not set it as an input.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        taskConfigs: v.optional(
          v.pipe(
            v.array(GoogleCloudIntegrationsV1alphaTaskConfigSchema),
            v.description(
              "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
            ),
          ),
        ),
        taskConfigsInternal: v.optional(
          v.pipe(
            v.array(EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema),
            v.description(
              "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
            ),
          ),
        ),
        teardown: v.optional(EnterpriseCrmEventbusProtoTeardownSchema),
        triggerConfigs: v.optional(
          v.pipe(
            v.array(GoogleCloudIntegrationsV1alphaTriggerConfigSchema),
            v.description('Optional. Trigger configurations.'),
          ),
        ),
        triggerConfigsInternal: v.optional(
          v.pipe(
            v.array(EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema),
            v.description('Optional. Trigger configurations.'),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Auto-generated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        userLabel: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A user-defined label that annotates an integration version. Typically, this is only set when the integration version is created.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema),
  postV1ParentVersionsUpload: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/versions:upload',
      tags: ['projects'],
      description:
        'Uploads an integration. The content can be a previously downloaded integration. Performs the same function as CreateDraftIntegrationVersion, but accepts input in a string format, which holds the complete representation of the IntegrationVersion content.',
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
          v.pipe(v.string(), v.description('The textproto of the integration_version.')),
        ),
        fileFormat: v.optional(
          v.pipe(
            v.picklist(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML']),
            v.description('File format for upload request.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema),
}
