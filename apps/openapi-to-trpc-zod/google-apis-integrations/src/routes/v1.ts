import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CallbackGenerateToken: t.procedure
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
        code: z.string().exactOptional(),
        gcpProjectId: z.string().exactOptional(),
        product: z.enum(['UNSPECIFIED_PRODUCT', 'IP', 'APIGEE', 'SECURITY']).exactOptional(),
        redirectUri: z.string().exactOptional(),
        state: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorPlatformRegionsEnumerate: t.procedure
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
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationVersionTakeoverEditLock: t.procedure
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
        integrationVersion: z.string(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema)
    .mutation(() => {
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
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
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
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
    .mutation(() => {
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
    .output(GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameDownload: t.procedure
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
        fileFormat: z.enum(['FILE_FORMAT_UNSPECIFIED', 'JSON', 'YAML']).exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameExecute: t.procedure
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
        parameters: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.meta({
          description: 'Optional. Passed in as parameters to each integration execution. Redacted',
        }).exactOptional(),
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
    .output(GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameLift: t.procedure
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
        suspensionResult: z
          .string()
          .meta({
            description:
              'User passed in suspension result and will be used to control workflow execution branching behavior by setting up corresponnding edge condition with suspension result. For example, if you want to lift the suspension, you can pass "Approved", or if you want to reject the suspension and terminate workfloe execution, you can pass "Rejected" and terminate the workflow execution with configuring the edge condition.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NamePublish: t.procedure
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
    .output(GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameResolve: t.procedure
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
        suspension: GoogleCloudIntegrationsV1alphaSuspensionSchema.meta({
          description:
            'Suspension, containing the event_execution_info_id, task_id, and state to set on the corresponding suspension record.',
        }).exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameSchedule: t.procedure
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
        parameters: EnterpriseCrmEventbusProtoEventParametersSchema.meta({
          description: 'Passed in as parameters to each integration execution.',
        }).exactOptional(),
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
    .output(GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameTest: t.procedure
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
        integrationVersion: GoogleCloudIntegrationsV1alphaIntegrationVersionSchema.meta({
          description: 'Required. integration config to execute the workflow',
        }).exactOptional(),
        parameters: EnterpriseCrmFrontendsEventbusProtoEventParametersSchema.meta({
          description: 'Optional. Passed in as parameters to each integration execution.',
        }).exactOptional(),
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
    .output(GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameUnpublish: t.procedure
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
  postV1ParentAppsScriptProjects: t.procedure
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
    .output(GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAppsScriptProjectsLink: t.procedure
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
        scriptId: z
          .string()
          .meta({ description: 'The id of the Apps Script project to be linked.' })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAuthConfigs: t.procedure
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
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAuthConfigs: t.procedure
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
        decryptedCredential: GoogleCloudIntegrationsV1alphaCredentialSchema.meta({
          description: 'Raw auth credentials.',
        }).exactOptional(),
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
    .output(GoogleCloudIntegrationsV1alphaAuthConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentCertificates: t.procedure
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
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCertificates: t.procedure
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
        rawCertificate: GoogleCloudIntegrationsV1alphaClientCertificateSchema.meta({
          description: 'Input only. Raw client certificate which would be registered with trawler',
        }).exactOptional(),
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
    .output(GoogleCloudIntegrationsV1alphaCertificateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentClientmetadata: t.procedure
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
    .output(GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentClients: t.procedure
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
    .output(GoogleCloudIntegrationsV1alphaGetClientResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentClientsDeprovision: t.procedure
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
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentClientsProvision: t.procedure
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
        cloudKmsConfig: GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.meta({
          description:
            'Optional. OPTIONAL: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
        }).exactOptional(),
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
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentClientsSwitch: t.procedure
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
        cloudKmsConfig: GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema.meta({
          description:
            'Required. REQUIRED: Cloud KMS config for AuthModule to encrypt/decrypt credentials.',
        }).exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCloudFunctions: t.procedure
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
    .output(GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentConnections: t.procedure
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
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentExecutions: t.procedure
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
        'filterParams.customFilter': z.string().exactOptional(),
        'filterParams.endTime': z.string().exactOptional(),
        'filterParams.eventStatuses': z.array(z.string()).exactOptional(),
        'filterParams.executionId': z.string().exactOptional(),
        'filterParams.parameterKey': z.string().exactOptional(),
        'filterParams.parameterPairKey': z.string().exactOptional(),
        'filterParams.parameterPairValue': z.string().exactOptional(),
        'filterParams.parameterType': z.string().exactOptional(),
        'filterParams.parameterValue': z.string().exactOptional(),
        'filterParams.startTime': z.string().exactOptional(),
        'filterParams.taskStatuses': z.array(z.string()).exactOptional(),
        'filterParams.workflowName': z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        readMask: z.string().exactOptional(),
        refreshAcl: z.boolean().exactOptional(),
        truncateParams: z.boolean().exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentIntegrations: t.procedure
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
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuntimeActionSchemas: t.procedure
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
    .output(GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRuntimeEntitySchemas: t.procedure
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
    .output(GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSfdcChannels: t.procedure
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
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSfdcChannels: t.procedure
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
    .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSfdcInstances: t.procedure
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
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSfdcInstances: t.procedure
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
    .output(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSuspensions: t.procedure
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
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentVersions: t.procedure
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
        fieldMask: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentVersions: t.procedure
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
        newIntegration: z.boolean().exactOptional(),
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
          EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema.meta({
            description:
              'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
          }).exactOptional(),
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
        teardown: EnterpriseCrmEventbusProtoTeardownSchema.meta({
          description:
            'Optional. Contains a graph of tasks that will be executed before putting the event in a terminal state (SUCCEEDED/FAILED/FATAL), regardless of success or failure, similar to "finally" in code.',
        }).exactOptional(),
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
    .output(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentVersionsUpload: t.procedure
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
    .output(GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
