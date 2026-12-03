import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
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
        code: z.string().exactOptional(),
        gcpProjectId: z.string().exactOptional(),
        product: z.enum(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY']).exactOptional(),
        redirectUri: z.string().exactOptional(),
        state: z.string().exactOptional(),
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
      z.object({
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
      z.object({
        integrationVersion: z.string(),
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
        'clientCertificate.passphrase': z.string().exactOptional(),
        'clientCertificate.sslCertificate': z.string().exactOptional(),
        channelTopic: z
          .string()
          .meta({
            description: 'The Channel topic defined by salesforce once an channel is opened',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Time when the channel is created', readOnly: true })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description: 'Output only. Time when the channel was deleted. Empty if not deleted.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description for this channel' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Client level unique name/alias to easily reference a channel.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({
            description:
              'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
          })
          .exactOptional(),
        lastReplayId: z
          .string()
          .meta({ description: 'Last sfdc messsage replay id for channel' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when the channel was last updated',
            readOnly: true,
          })
          .exactOptional(),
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
        fileFormat: z.enum(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML']).exactOptional(),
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
        doNotPropagateError: z
          .boolean()
          .meta({
            description:
              'Optional. Flag to determine how to should propagate errors. If this flag is set to be true, it will not throw an exception. Instead, it will return a {@link ExecuteIntegrationsResponse} with an execution id and error messages as PostWithTriggerIdExecutionException in {@link EventParameters}. The flag is set to be false by default.',
          })
          .exactOptional(),
        executionId: z
          .string()
          .meta({ description: 'Optional. The id of the ON_HOLD execution to be resumed.' })
          .exactOptional(),
        inputParameters: z
          .record(z.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema)
          .meta({ description: 'Optional. Input parameters used by integration execution.' })
          .exactOptional(),
        parameterEntries: z
          .array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
          .meta({
            description:
              'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
          })
          .exactOptional(),
        parameters: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
          })
          .exactOptional(),
        triggerId: z
          .string()
          .meta({
            description:
              'Required. Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id). The trigger_id is in the format of `api_trigger/TRIGGER_NAME`.',
          })
          .exactOptional(),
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
        suspensionResult: z
          .string()
          .meta({
            description:
              'User passed in suspension result and will be used to control workflow execution branching behavior by setting up corresponnding edge condition with suspension result. For example, if you want to lift the suspension, you can pass "Approved", or if you want to reject the suspension and terminate workfloe execution, you can pass "Rejected" and terminate the workflow execution with configuring the edge condition.',
          })
          .exactOptional(),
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
        suspension: GoogleCloudIntegrationsV1alphaSuspensionSchema.exactOptional(),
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
        inputParameters: z
          .record(z.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema)
          .meta({ description: 'Optional. Input parameters used by integration execution.' })
          .exactOptional(),
        parameterEntries: z
          .array(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
          .meta({
            description:
              'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
          })
          .exactOptional(),
        parameters: EnterpriseCrmEventbusProtoEventParametersSchema.exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
          })
          .exactOptional(),
        scheduleTime: z
          .string()
          .meta({
            description:
              'The time that the integration should be executed. If the time is less or equal to the current time, the integration is executed immediately.',
          })
          .exactOptional(),
        triggerId: z
          .string()
          .meta({
            description:
              'Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id)',
          })
          .exactOptional(),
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
        clientId: z
          .string()
          .meta({
            description:
              'Required. This is used to identify the client on whose behalf the event will be executed.',
          })
          .exactOptional(),
        deadlineSecondsTime: z
          .string()
          .meta({ description: 'Optional. custom deadline of the rpc' })
          .exactOptional(),
        inputParameters: z
          .record(z.string(), GoogleCloudIntegrationsV1alphaValueTypeSchema)
          .meta({ description: 'Optional. Input parameters used during integration execution.' })
          .exactOptional(),
        integrationVersion: GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.exactOptional(),
        parameters: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.exactOptional(),
        testMode: z
          .boolean()
          .meta({
            description:
              'Optional. Can be specified in the event request, otherwise false (default). If true, enables tasks with condition "test_mode = true". If false, disables tasks with condition "test_mode = true" if global test mode (set by platform) is also false {@link EventBusConfig}.',
          })
          .exactOptional(),
        triggerId: z
          .string()
          .meta({
            description:
              'Required. The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
          })
          .exactOptional(),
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
  postV1ParentAppsScriptProjects: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/appsScriptProjects',
      tags: ['projects'],
      description: 'Creates an Apps Script project.',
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
        appsScriptProject: z
          .string()
          .meta({ description: 'The name of the Apps Script project to be created.' })
          .exactOptional(),
        authConfigId: z
          .string()
          .meta({
            description:
              'The auth config id necessary to fetch the necessary credentials to create the project for external clients',
          })
          .exactOptional(),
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
        scriptId: z
          .string()
          .meta({ description: 'The id of the Apps Script project to be linked.' })
          .exactOptional(),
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
        readMask: z.string().exactOptional(),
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
        'clientCertificate.encryptedPrivateKey': z.string().exactOptional(),
        'clientCertificate.passphrase': z.string().exactOptional(),
        'clientCertificate.sslCertificate': z.string().exactOptional(),
        certificateId: z
          .string()
          .meta({ description: 'Certificate id for client certificate' })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the auth config is created.',
            readOnly: true,
          })
          .exactOptional(),
        creatorEmail: z
          .string()
          .meta({
            description:
              "The creator's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
          })
          .exactOptional(),
        credentialType: z
          .enum([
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
          ])
          .meta({ description: 'Credential type of the encrypted credential.' })
          .exactOptional(),
        decryptedCredential: GoogleCloudIntegrationsV1alphaCredentialSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the auth config.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'The name of the auth config.' })
          .exactOptional(),
        encryptedCredential: z
          .string()
          .meta({
            description:
              'Auth credential encrypted by Cloud KMS. Can be decrypted as Credential with proper KMS key.',
          })
          .exactOptional(),
        expiryNotificationDuration: z
          .array(z.string())
          .meta({
            description:
              'User can define the time to receive notification after which the auth config becomes invalid. Support up to 30 days. Support granularity in hours.',
          })
          .exactOptional(),
        lastModifierEmail: z
          .string()
          .meta({
            description:
              "The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Resource name of the SFDC instance projects/{project}/locations/{location}/authConfigs/{authConfig}.',
          })
          .exactOptional(),
        overrideValidTime: z
          .string()
          .meta({
            description:
              'User provided expiry time to override. For the example of Salesforce, username/password credentials can be valid for 6 months depending on the instance settings.',
          })
          .exactOptional(),
        reason: z
          .string()
          .meta({ description: 'The reason / details of the current status.' })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'VALID',
            'INVALID',
            'SOFT_DELETED',
            'EXPIRED',
            'UNAUTHORIZED',
            'UNSUPPORTED',
          ])
          .meta({ description: 'The status of the auth config.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp when the auth config is modified.',
            readOnly: true,
          })
          .exactOptional(),
        validTime: z
          .string()
          .meta({
            description:
              "The time until the auth config is valid. Empty or max value is considered the auth config won't expire.",
          })
          .exactOptional(),
        visibility: z
          .enum(['AUTH_CONFIG_VISIBILITY_UNSPECIFIED', 'PRIVATE', 'CLIENT_VISIBLE'])
          .meta({ description: 'The visibility of the auth config.' })
          .exactOptional(),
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
        readMask: z.string().exactOptional(),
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
        certificateStatus: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'EXPIRED'])
          .meta({ description: 'Status of the certificate' })
          .exactOptional(),
        credentialId: z
          .string()
          .meta({
            description:
              'Immutable. Credential id that will be used to register with trawler INTERNAL_ONLY',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the certificate' })
          .exactOptional(),
        displayName: z.string().meta({ description: 'Name of the certificate' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. Auto generated primary key', readOnly: true })
          .exactOptional(),
        rawCertificate: GoogleCloudIntegrationsV1alphaClientCertificateSchema.exactOptional(),
        requestorId: z
          .string()
          .meta({
            description: 'Immutable. Requestor ID to be used to register certificate with trawler',
          })
          .exactOptional(),
        validEndTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp after which certificate will expire',
            readOnly: true,
          })
          .exactOptional(),
        validStartTime: z
          .string()
          .meta({
            description: 'Output only. The timestamp after which certificate will be valid',
            readOnly: true,
          })
          .exactOptional(),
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
        cloudKmsConfig: GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.exactOptional(),
        createSampleWorkflows: z
          .boolean()
          .meta({
            description:
              'Optional. Indicates if sample workflow should be created along with provisioning',
          })
          .exactOptional(),
        provisionGmek: z
          .boolean()
          .meta({ description: 'Optional. Indicates provision with GMEK or CMEK' })
          .exactOptional(),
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
        cloudKmsConfig: GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.exactOptional(),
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
        functionName: z
          .string()
          .meta({ description: 'The function name of CF to be created' })
          .exactOptional(),
        functionRegion: z
          .string()
          .meta({ description: 'The function region of CF to be created' })
          .exactOptional(),
        projectId: z
          .string()
          .meta({
            description:
              'Indicates the id of the GCP project that the function will be created in.',
          })
          .exactOptional(),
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
        orderBy: z.string().exactOptional(),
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
        'filterParams.customFilter': z.string().exactOptional(),
        'filterParams.endTime': z.string().exactOptional(),
        'filterParams.eventStatuses': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filterParams.executionId': z.string().exactOptional(),
        'filterParams.parameterKey': z.string().exactOptional(),
        'filterParams.parameterPairKey': z.string().exactOptional(),
        'filterParams.parameterPairValue': z.string().exactOptional(),
        'filterParams.parameterType': z.string().exactOptional(),
        'filterParams.parameterValue': z.string().exactOptional(),
        'filterParams.startTime': z.string().exactOptional(),
        'filterParams.taskStatuses': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'filterParams.workflowName': z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
        refreshAcl: z.stringbool().exactOptional(),
        truncateParams: z.stringbool().exactOptional(),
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
        orderBy: z.string().exactOptional(),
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
        readMask: z.string().exactOptional(),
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
        channelTopic: z
          .string()
          .meta({
            description: 'The Channel topic defined by salesforce once an channel is opened',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Time when the channel is created', readOnly: true })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description: 'Output only. Time when the channel was deleted. Empty if not deleted.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description for this channel' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Client level unique name/alias to easily reference a channel.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({
            description:
              'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
          })
          .exactOptional(),
        lastReplayId: z
          .string()
          .meta({ description: 'Last sfdc messsage replay id for channel' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Resource name of the SFDC channel projects/{project}/locations/{location}/sfdcInstances/{sfdc_instance}/sfdcChannels/{sfdc_channel}.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when the channel was last updated',
            readOnly: true,
          })
          .exactOptional(),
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
        readMask: z.string().exactOptional(),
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
        authConfigId: z
          .array(z.string())
          .meta({
            description: 'A list of AuthConfigs that can be tried to open the channel to SFDC',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Time when the instance is created', readOnly: true })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description: 'Output only. Time when the instance was deleted. Empty if not deleted.',
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the sfdc instance.' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'User selected unique name/alias to easily reference an instance.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Resource name of the SFDC instance projects/{project}/locations/{location}/sfdcInstances/{sfdcInstance}.',
          })
          .exactOptional(),
        serviceAuthority: z
          .string()
          .meta({
            description:
              'URL used for API calls after authentication (the login authority is configured within the referenced AuthConfig).',
          })
          .exactOptional(),
        sfdcOrgId: z
          .string()
          .meta({ description: 'The SFDC Org Id. This is defined in salesforce.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. Time when the instance was last updated',
            readOnly: true,
          })
          .exactOptional(),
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
        orderBy: z.string().exactOptional(),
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
        fieldMask: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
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
        newIntegration: z.stringbool().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. Auto-generated.', readOnly: true })
          .exactOptional(),
        databasePersistencePolicy: z
          .enum(['DATABASE_PERSISTENCE_POLICY_UNSPECIFIED', 'DATABASE_PERSISTENCE_DISABLED'])
          .meta({
            description:
              'Optional. Flag to disable database persistence for execution data, including event execution info, execution export info, execution metadata index and execution param index.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Optional. The integration description.' })
          .exactOptional(),
        errorCatcherConfigs: z
          .array(GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema)
          .meta({
            description:
              "Optional. Error Catch Task configuration for the integration. It's optional.",
          })
          .exactOptional(),
        integrationParameters: z
          .array(GoogleCloudIntegrationsV1alphaIntegrationParameterSchema)
          .meta({
            description:
              'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
          })
          .exactOptional(),
        integrationParametersInternal:
          EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema.exactOptional(),
        lastModifierEmail: z
          .string()
          .meta({
            description:
              "Optional. The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
          })
          .exactOptional(),
        lockHolder: z
          .string()
          .meta({
            description:
              "Optional. The edit lock holder's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. Auto-generated primary key.', readOnly: true })
          .exactOptional(),
        origin: z
          .enum(['UNSPECIFIED', 'UI', 'PIPER_V2', 'PIPER_V3', 'APPLICATION_IP_PROVISIONING'])
          .meta({
            description:
              'Optional. The origin that indicates where this integration is coming from.',
          })
          .exactOptional(),
        parentTemplateId: z
          .string()
          .meta({
            description:
              'Optional. The id of the template which was used to create this integration_version.',
          })
          .exactOptional(),
        runAsServiceAccount: z
          .string()
          .meta({
            description:
              'Optional. The run-as service account email, if set and auth config is not configured, that will be used to generate auth token to be used in Connector task, Rest caller task and Cloud function task.',
          })
          .exactOptional(),
        snapshotNumber: z
          .string()
          .meta({
            description:
              'Optional. An increasing sequence that is set when a new snapshot is created. The last created snapshot can be identified by [workflow_name, org_id latest(snapshot_number)]. However, last created snapshot need not be same as the HEAD. So users should always use "HEAD" tag to identify the head.',
          })
          .exactOptional(),
        state: z
          .enum(['INTEGRATION_STATE_UNSPECIFIED', 'DRAFT', 'ACTIVE', 'ARCHIVED', 'SNAPSHOT'])
          .meta({ description: 'Output only. User should not set it as an input.', readOnly: true })
          .exactOptional(),
        status: z
          .enum(['UNKNOWN', 'DRAFT', 'ACTIVE', 'ARCHIVED', 'SNAPSHOT'])
          .meta({
            description: 'Output only. Generated by eventbus. User should not set it as an input.',
            readOnly: true,
          })
          .exactOptional(),
        taskConfigs: z
          .array(GoogleCloudIntegrationsV1alphaTaskConfigSchema)
          .meta({
            description:
              "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
          })
          .exactOptional(),
        taskConfigsInternal: z
          .array(EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema)
          .meta({
            description:
              "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
          })
          .exactOptional(),
        teardown: EnterpriseCrmEventbusProtoTeardownSchema.exactOptional(),
        triggerConfigs: z
          .array(GoogleCloudIntegrationsV1alphaTriggerConfigSchema)
          .meta({ description: 'Optional. Trigger configurations.' })
          .exactOptional(),
        triggerConfigsInternal: z
          .array(EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema)
          .meta({ description: 'Optional. Trigger configurations.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. Auto-generated.', readOnly: true })
          .exactOptional(),
        userLabel: z
          .string()
          .meta({
            description:
              'Optional. A user-defined label that annotates an integration version. Typically, this is only set when the integration version is created.',
          })
          .exactOptional(),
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
        content: z
          .string()
          .meta({ description: 'The textproto of the integration_version.' })
          .exactOptional(),
        fileFormat: z
          .enum(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML'])
          .meta({ description: 'File format for upload request.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema),
}
