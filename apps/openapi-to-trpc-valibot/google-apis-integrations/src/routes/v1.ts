import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CallbackGenerateToken: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          code: v.string(),
          gcpProjectId: v.string(),
          product: v.picklist(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY']),
          redirectUri: v.string(),
          state: v.string(),
        }),
      ),
    )
    .output(GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorPlatformRegionsEnumerate: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    )
    .output(GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationVersionTakeoverEditLock: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        integrationVersion: v.string(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameDownload: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        fileFormat: v.optional(v.picklist(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML'])),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameExecute: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
        parameters: v.optional(
          v.pipe(
            EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
            v.description(
              'Optional. Passed in as parameters to each integration execution. Redacted',
            ),
          ),
        ),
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
    .output(GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLift: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
    .output(GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NamePublish: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameResolve: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        suspension: v.optional(
          v.pipe(
            GoogleCloudIntegrationsV1alphaSuspensionSchema,
            v.description(
              'Suspension, containing the event_execution_info_id, task_id, and state to set on the corresponding suspension record.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameSchedule: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
        parameters: v.optional(
          v.pipe(
            EnterpriseCrmEventbusProtoEventParametersSchema,
            v.description('Passed in as parameters to each integration execution.'),
          ),
        ),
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
    .output(GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameTest: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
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
        integrationVersion: v.optional(
          v.pipe(
            GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
            v.description('Required. integration config to execute the workflow'),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
            v.description('Optional. Passed in as parameters to each integration execution.'),
          ),
        ),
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
    .output(GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUnpublish: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAppsScriptProjects: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAppsScriptProjectsLink: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        scriptId: v.optional(
          v.pipe(v.string(), v.description('The id of the Apps Script project to be linked.')),
        ),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAuthConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        readMask: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAuthConfigs: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
        decryptedCredential: v.optional(
          v.pipe(
            GoogleCloudIntegrationsV1alphaCredentialSchema,
            v.description('Raw auth credentials.'),
          ),
        ),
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
    .output(GoogleCloudIntegrationsV1alphaAuthConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCertificates: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        readMask: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCertificates: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
        rawCertificate: v.optional(
          v.pipe(
            GoogleCloudIntegrationsV1alphaClientCertificateSchema,
            v.description(
              'Input only. Raw client certificate which would be registered with trawler',
            ),
          ),
        ),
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
    .output(GoogleCloudIntegrationsV1alphaCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentClientmetadata: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentClients: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaGetClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentClientsDeprovision: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentClientsProvision: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        cloudKmsConfig: v.optional(
          v.pipe(
            GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema,
            v.description(
              'Optional. OPTIONAL: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
            ),
          ),
        ),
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
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentClientsSwitch: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        cloudKmsConfig: v.optional(
          v.pipe(
            GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema,
            v.description(
              'Required. REQUIRED: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCloudFunctions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentConnections: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentExecutions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        'filterParams.customFilter': v.optional(v.string()),
        'filterParams.endTime': v.optional(v.string()),
        'filterParams.eventStatuses': v.optional(v.array(v.string())),
        'filterParams.executionId': v.optional(v.string()),
        'filterParams.parameterKey': v.optional(v.string()),
        'filterParams.parameterPairKey': v.optional(v.string()),
        'filterParams.parameterPairValue': v.optional(v.string()),
        'filterParams.parameterType': v.optional(v.string()),
        'filterParams.parameterValue': v.optional(v.string()),
        'filterParams.startTime': v.optional(v.string()),
        'filterParams.taskStatuses': v.optional(v.array(v.string())),
        'filterParams.workflowName': v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        readMask: v.optional(v.string()),
        refreshAcl: v.optional(v.boolean()),
        truncateParams: v.optional(v.boolean()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentIntegrations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuntimeActionSchemas: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuntimeEntitySchemas: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSfdcChannels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        readMask: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSfdcChannels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSfdcInstances: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        readMask: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSfdcInstances: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSuspensions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentVersions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        fieldMask: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentVersions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        newIntegration: v.optional(v.boolean()),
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
          v.pipe(
            EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema,
            v.description(
              'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
            ),
          ),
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
        teardown: v.optional(
          v.pipe(
            EnterpriseCrmEventbusProtoTeardownSchema,
            v.description(
              'Optional. Contains a graph of tasks that will be executed before putting the event in a terminal state (SUCCEEDED/FAILED/FATAL), regardless of success or failure, similar to "finally" in code.',
            ),
          ),
        ),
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
    .output(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentVersionsUpload: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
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
    .output(GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
