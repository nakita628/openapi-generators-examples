import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getV1CallbackGenerateToken = os
  .route({
    method: 'GET',
    path: '/v1/callback:generateToken',
    tags: ['callback'],
    description:
      "Receives the auth code and auth config id to combine that with the client id and secret to retrieve access tokens from the token endpoint. Returns either a success or error message when it's done.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'code?': type('string'),
      'gcpProjectId?': type('string'),
      'product?': type("'UNSPECIFIED_PRODUCT' | 'IP' | 'APIGEE' | 'SECURITY'"),
      'redirectUri?': type('string'),
      'state?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaGenerateTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectorPlatformRegionsEnumerate = os
  .route({
    method: 'GET',
    path: '/v1/connectorPlatformRegions:enumerate',
    tags: ['connectorPlatformRegions'],
    description: 'Enumerates the regions for which Connector Platform is provisioned.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaEnumerateConnectorPlatformRegionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IntegrationVersionTakeoverEditLock = os
  .route({
    method: 'POST',
    path: '/v1/{integrationVersion}:takeoverEditLock',
    tags: ['projects'],
    description:
      'Clears the `locked_by` and `locked_at_timestamp`in the DRAFT version of this integration. It then performs the same action as the CreateDraftIntegrationVersion (i.e., copies the DRAFT version of the integration as a SNAPSHOT and then creates a new DRAFT version with the `locked_by` set to the `user_taking_over` and the `locked_at_timestamp` set to the current timestamp). Both the `locked_by` and `user_taking_over` are notified via email about the takeover. This RPC throws an exception if the integration is not in DRAFT status or if the `locked_by` and `locked_at_timestamp` fields are not set.The TakeoverEdit lock is treated the same as an edit of the integration, and hence shares ACLs with edit. Audit fields updated include last_modified_timestamp, last_modified_by.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      integrationVersion: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaTakeoverEditLockResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      "Gets an sfdc channel. If the channel doesn't exist, Code.NOT_FOUND exception will be thrown.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['projects'],
    description: 'Deletes an sfdc channel.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Updates an sfdc channel. Updates the sfdc channel in spanner. Returns the sfdc channel.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'clientCertificate.passphrase?': type('string'),
      'clientCertificate.sslCertificate?': type('string'),
      'channelTopic?': type('string').describe(
        'The Channel topic defined by salesforce once an channel is opened',
      ),
      'createTime?': type('string').describe('Output only. Time when the channel is created'),
      'deleteTime?': type('string').describe(
        'Output only. Time when the channel was deleted. Empty if not deleted.',
      ),
      'description?': type('string').describe('The description for this channel'),
      'displayName?': type('string').describe(
        'Client level unique name/alias to easily reference a channel.',
      ),
      'isActive?': type('boolean').describe(
        'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
      ),
      'lastReplayId?': type('string').describe('Last sfdc messsage replay id for channel'),
      'updateTime?': type('string').describe('Output only. Time when the channel was last updated'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1/{name}:cancel',
    tags: ['projects'],
    description: 'Cancellation of an execution',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaCancelExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameDownload = os
  .route({
    method: 'GET',
    path: '/v1/{name}:download',
    tags: ['projects'],
    description:
      'Downloads an integration. Retrieves the `IntegrationVersion` for a given `integration_id` and returns the response as a string.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fileFormat?': type("'FILE_FORMAT_UNSPECIFIED' | 'JSON' | 'YAML'"),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaDownloadIntegrationVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameExecute = os
  .route({
    method: 'POST',
    path: '/v1/{name}:execute',
    tags: ['projects'],
    description:
      'Executes integrations synchronously by passing the trigger id in the request body. The request is not returned until the requested executions are either fulfilled or experienced an error. If the integration name is not specified (passing `-`), all of the associated integration under the given trigger_id will be executed. Otherwise only the specified integration for the given `trigger_id` is executed. This is helpful for execution the integration from UI.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'doNotPropagateError?': type('boolean').describe(
        'Optional. Flag to determine how to should propagate errors. If this flag is set to be true, it will not throw an exception. Instead, it will return a {@link ExecuteIntegrationsResponse} with an execution id and error messages as PostWithTriggerIdExecutionException in {@link EventParameters}. The flag is set to be false by default.',
      ),
      'executionId?': type('string').describe(
        'Optional. The id of the ON_HOLD execution to be resumed.',
      ),
      'inputParameters?': type({
        '[string]': GoogleCloudIntegrationsV1alphaValueTypeSchema,
      }).describe('Optional. Input parameters used by integration execution.'),
      'parameterEntries?': type(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
        .array()
        .describe(
          'Optional. Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
        ),
      'parameters?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
      'requestId?': type('string').describe(
        'Optional. This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
      ),
      'triggerId?': type('string').describe(
        'Required. Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id). The trigger_id is in the format of `api_trigger/TRIGGER_NAME`.',
      ),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaExecuteIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameLift = os
  .route({
    method: 'POST',
    path: '/v1/{name}:lift',
    tags: ['projects'],
    description:
      '* Lifts suspension for advanced suspension task. Fetch corresponding suspension with provided suspension Id, resolve suspension, and set up suspension result for the Suspension Task.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'suspensionResult?': type('string').describe(
        'User passed in suspension result and will be used to control workflow execution branching behavior by setting up corresponnding edge condition with suspension result. For example, if you want to lift the suspension, you can pass "Approved", or if you want to reject the suspension and terminate workfloe execution, you can pass "Rejected" and terminate the workflow execution with configuring the edge condition.',
      ),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaLiftSuspensionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NamePublish = os
  .route({
    method: 'POST',
    path: '/v1/{name}:publish',
    tags: ['projects'],
    description:
      'This RPC throws an exception if the integration is in ARCHIVED or ACTIVE state. This RPC throws an exception if the version being published is DRAFT, and if the `locked_by` user is not the same as the user performing the Publish. Audit fields updated include last_published_timestamp, last_published_by, last_modified_timestamp, last_modified_by. Any existing lock is on this integration is released.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaPublishIntegrationVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameResolve = os
  .route({
    method: 'POST',
    path: '/v1/{name}:resolve',
    tags: ['projects'],
    description:
      '* Resolves (lifts/rejects) any number of suspensions. If the integration is already running, only the status of the suspension is updated. Otherwise, the suspended integration will begin execution again.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'suspension?': GoogleCloudIntegrationsV1alphaSuspensionSchema,
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaResolveSuspensionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameSchedule = os
  .route({
    method: 'POST',
    path: '/v1/{name}:schedule',
    tags: ['projects'],
    description:
      'Schedules an integration for execution by passing the trigger id and the scheduled time in the request body.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'inputParameters?': type({
        '[string]': GoogleCloudIntegrationsV1alphaValueTypeSchema,
      }).describe('Optional. Input parameters used by integration execution.'),
      'parameterEntries?': type(EnterpriseCrmFrontendsEventbusProtoParameterEntrySchema)
        .array()
        .describe(
          'Parameters are a part of Event and can be used to communicate between different tasks that are part of the same integration execution.',
        ),
      'parameters?': EnterpriseCrmEventbusProtoEventParametersSchema,
      'requestId?': type('string').describe(
        'This is used to de-dup incoming request: if the duplicate request was detected, the response from the previous execution is returned.',
      ),
      'scheduleTime?': type('string').describe(
        'The time that the integration should be executed. If the time is less or equal to the current time, the integration is executed immediately.',
      ),
      'triggerId?': type('string').describe(
        'Matched against all {@link TriggerConfig}s across all integrations. i.e. TriggerConfig.trigger_id.equals(trigger_id)',
      ),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaScheduleIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameTest = os
  .route({
    method: 'POST',
    path: '/v1/{name}:test',
    tags: ['projects'],
    description: 'Execute the integration in draft state',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'clientId?': type('string').describe(
        'Required. This is used to identify the client on whose behalf the event will be executed.',
      ),
      'deadlineSecondsTime?': type('string').describe('Optional. custom deadline of the rpc'),
      'inputParameters?': type({
        '[string]': GoogleCloudIntegrationsV1alphaValueTypeSchema,
      }).describe('Optional. Input parameters used during integration execution.'),
      'integrationVersion?': GoogleCloudIntegrationsV1alphaIntegrationVersionSchema,
      'parameters?': EnterpriseCrmFrontendsEventbusProtoEventParametersSchema,
      'testMode?': type('boolean').describe(
        'Optional. Can be specified in the event request, otherwise false (default). If true, enables tasks with condition "test_mode = true". If false, disables tasks with condition "test_mode = true" if global test mode (set by platform) is also false {@link EventBusConfig}.',
      ),
      'triggerId?': type('string').describe(
        'Required. The trigger id of the integration trigger config. If both trigger_id and client_id is present, the integration is executed from the start tasks provided by the matching trigger config otherwise it is executed from the default start tasks.',
      ),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaTestIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NameUnpublish = os
  .route({
    method: 'POST',
    path: '/v1/{name}:unpublish',
    tags: ['projects'],
    description:
      'Sets the status of the ACTIVE integration to SNAPSHOT with a new tag "PREVIOUSLY_PUBLISHED" after validating it. The "HEAD" and "PUBLISH_REQUESTED" tags do not change. This RPC throws an exception if the version being snapshot is not ACTIVE. Audit fields added include action, action_by, action_timestamp.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentAppsScriptProjects = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/appsScriptProjects',
    tags: ['projects'],
    description: 'Creates an Apps Script project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'appsScriptProject?': type('string').describe(
        'The name of the Apps Script project to be created.',
      ),
      'authConfigId?': type('string').describe(
        'The auth config id necessary to fetch the necessary credentials to create the project for external clients',
      ),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaCreateAppsScriptProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentAppsScriptProjectsLink = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/appsScriptProjects:link',
    tags: ['projects'],
    description: 'Links a existing Apps Script project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'scriptId?': type('string').describe('The id of the Apps Script project to be linked.'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaLinkAppsScriptProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentAuthConfigs = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/authConfigs',
    tags: ['projects'],
    description:
      'Lists all auth configs that match the filter. Restrict to auth configs belong to the current client only.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'readMask?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaListAuthConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentAuthConfigs = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/authConfigs',
    tags: ['projects'],
    description:
      'Creates an auth config record. Fetch corresponding credentials for specific auth types, e.g. access token for OAuth 2.0, JWT token for JWT. Encrypt the auth config with Cloud KMS and store the encrypted credentials in Spanner. Returns the encrypted auth config.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'clientCertificate.encryptedPrivateKey?': type('string'),
      'clientCertificate.passphrase?': type('string'),
      'clientCertificate.sslCertificate?': type('string'),
      'certificateId?': type('string').describe('Certificate id for client certificate'),
      'createTime?': type('string').describe(
        'Output only. The timestamp when the auth config is created.',
      ),
      'creatorEmail?': type('string').describe(
        "The creator's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      ),
      'credentialType?': type(
        "'CREDENTIAL_TYPE_UNSPECIFIED' | 'USERNAME_AND_PASSWORD' | 'API_KEY' | 'OAUTH2_AUTHORIZATION_CODE' | 'OAUTH2_IMPLICIT' | 'OAUTH2_CLIENT_CREDENTIALS' | 'OAUTH2_RESOURCE_OWNER_CREDENTIALS' | 'JWT' | 'AUTH_TOKEN' | 'SERVICE_ACCOUNT' | 'CLIENT_CERTIFICATE_ONLY' | 'OIDC_TOKEN'",
      ).describe('Credential type of the encrypted credential.'),
      'decryptedCredential?': GoogleCloudIntegrationsV1alphaCredentialSchema,
      'description?': type('string').describe('A description of the auth config.'),
      'displayName?': type('string').describe('The name of the auth config.'),
      'encryptedCredential?': type('string').describe(
        'Auth credential encrypted by Cloud KMS. Can be decrypted as Credential with proper KMS key.',
      ),
      'expiryNotificationDuration?': type('string[]').describe(
        'User can define the time to receive notification after which the auth config becomes invalid. Support up to 30 days. Support granularity in hours.',
      ),
      'lastModifierEmail?': type('string').describe(
        "The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      ),
      'name?': type('string').describe(
        'Resource name of the SFDC instance projects/{project}/locations/{location}/authConfigs/{authConfig}.',
      ),
      'overrideValidTime?': type('string').describe(
        'User provided expiry time to override. For the example of Salesforce, username/password credentials can be valid for 6 months depending on the instance settings.',
      ),
      'reason?': type('string').describe('The reason / details of the current status.'),
      'state?': type(
        "'STATE_UNSPECIFIED' | 'VALID' | 'INVALID' | 'SOFT_DELETED' | 'EXPIRED' | 'UNAUTHORIZED' | 'UNSUPPORTED'",
      ).describe('The status of the auth config.'),
      'updateTime?': type('string').describe(
        'Output only. The timestamp when the auth config is modified.',
      ),
      'validTime?': type('string').describe(
        "The time until the auth config is valid. Empty or max value is considered the auth config won't expire.",
      ),
      'visibility?': type(
        "'AUTH_CONFIG_VISIBILITY_UNSPECIFIED' | 'PRIVATE' | 'CLIENT_VISIBLE'",
      ).describe('The visibility of the auth config.'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaAuthConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentCertificates = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/certificates',
    tags: ['projects'],
    description:
      'List all the certificates that match the filter. Restrict to certificate of current client only.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'readMask?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaListCertificatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentCertificates = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/certificates',
    tags: ['projects'],
    description:
      'Creates a new certificate. The certificate will be registered to the trawler service and will be encrypted using cloud KMS and stored in Spanner Returns the certificate.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'certificateStatus?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'EXPIRED'").describe(
        'Status of the certificate',
      ),
      'credentialId?': type('string').describe(
        'Immutable. Credential id that will be used to register with trawler INTERNAL_ONLY',
      ),
      'description?': type('string').describe('Description of the certificate'),
      'displayName?': type('string').describe('Name of the certificate'),
      'name?': type('string').describe('Output only. Auto generated primary key'),
      'rawCertificate?': GoogleCloudIntegrationsV1alphaClientCertificateSchema,
      'requestorId?': type('string').describe(
        'Immutable. Requestor ID to be used to register certificate with trawler',
      ),
      'validEndTime?': type('string').describe(
        'Output only. The timestamp after which certificate will expire',
      ),
      'validStartTime?': type('string').describe(
        'Output only. The timestamp after which certificate will be valid',
      ),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaCertificateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentClientmetadata = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/clientmetadata',
    tags: ['projects'],
    description: 'Gets the metadata info for the requested client',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaGetClientMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentClients = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/clients',
    tags: ['projects'],
    description: 'Gets the client configuration for the given project and location resource name',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaGetClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentClientsDeprovision = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/clients:deprovision',
    tags: ['projects'],
    description:
      'Perform the deprovisioning steps to disable a user GCP project to use IP and purge all related data in a wipeout-compliant way.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentClientsProvision = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/clients:provision',
    tags: ['projects'],
    description:
      'Perform the provisioning steps to enable a user GCP project to use IP. If GCP project already registered on IP end via Apigee Integration, provisioning will fail.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'cloudKmsConfig?': GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema,
      'createSampleWorkflows?': type('boolean').describe(
        'Optional. Indicates if sample workflow should be created along with provisioning',
      ),
      'provisionGmek?': type('boolean').describe('Optional. Indicates provision with GMEK or CMEK'),
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentClientsSwitch = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/clients:switch',
    tags: ['projects'],
    description: 'Update client from GMEK to CMEK',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'cloudKmsConfig?': GoogleCloudIntegrationsV1alphaCloudKmsConfigSchema,
    }),
  )
  .output(GoogleProtobufEmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentCloudFunctions = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/cloudFunctions',
    tags: ['projects'],
    description: 'Creates an cloud function project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'functionName?': type('string').describe('The function name of CF to be created'),
      'functionRegion?': type('string').describe('The function region of CF to be created'),
      'projectId?': type('string').describe(
        'Indicates the id of the GCP project that the function will be created in.',
      ),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaCreateCloudFunctionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentConnections = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/connections',
    tags: ['projects'],
    description: 'Lists Connections in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaListConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentExecutions = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/executions',
    tags: ['projects'],
    description:
      'Lists the results of all the integration executions. The response includes the same information as the [execution log](https://cloud.google.com/application-integration/docs/viewing-logs) in the Integration UI.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'filterParams.customFilter?': type('string'),
      'filterParams.endTime?': type('string'),
      'filterParams.eventStatuses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filterParams.executionId?': type('string'),
      'filterParams.parameterKey?': type('string'),
      'filterParams.parameterPairKey?': type('string'),
      'filterParams.parameterPairValue?': type('string'),
      'filterParams.parameterType?': type('string'),
      'filterParams.parameterValue?': type('string'),
      'filterParams.startTime?': type('string'),
      'filterParams.taskStatuses?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filterParams.workflowName?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'readMask?': type('string'),
      'refreshAcl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'truncateParams?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaListExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentIntegrations = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/integrations',
    tags: ['projects'],
    description: 'Returns the list of all integrations in the specified project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaListIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentRuntimeActionSchemas = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/runtimeActionSchemas',
    tags: ['projects'],
    description:
      'Lists the JSON schemas for the inputs and outputs of actions, filtered by action name.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaListRuntimeActionSchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentRuntimeEntitySchemas = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/runtimeEntitySchemas',
    tags: ['projects'],
    description:
      'Lists the JSON schemas for the properties of runtime entities, filtered by entity name.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaListRuntimeEntitySchemasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentSfdcChannels = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/sfdcChannels',
    tags: ['projects'],
    description:
      'Lists all sfdc channels that match the filter. Restrict to sfdc channels belonging to the current client only.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'readMask?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaListSfdcChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentSfdcChannels = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/sfdcChannels',
    tags: ['projects'],
    description:
      'Creates an sfdc channel record. Store the sfdc channel in Spanner. Returns the sfdc channel.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'channelTopic?': type('string').describe(
        'The Channel topic defined by salesforce once an channel is opened',
      ),
      'createTime?': type('string').describe('Output only. Time when the channel is created'),
      'deleteTime?': type('string').describe(
        'Output only. Time when the channel was deleted. Empty if not deleted.',
      ),
      'description?': type('string').describe('The description for this channel'),
      'displayName?': type('string').describe(
        'Client level unique name/alias to easily reference a channel.',
      ),
      'isActive?': type('boolean').describe(
        'Indicated if a channel has any active integrations referencing it. Set to false when the channel is created, and set to true if there is any integration published with the channel configured in it.',
      ),
      'lastReplayId?': type('string').describe('Last sfdc messsage replay id for channel'),
      'name?': type('string').describe(
        'Resource name of the SFDC channel projects/{project}/locations/{location}/sfdcInstances/{sfdc_instance}/sfdcChannels/{sfdc_channel}.',
      ),
      'updateTime?': type('string').describe('Output only. Time when the channel was last updated'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaSfdcChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentSfdcInstances = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/sfdcInstances',
    tags: ['projects'],
    description:
      'Lists all sfdc instances that match the filter. Restrict to sfdc instances belonging to the current client only.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'readMask?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaListSfdcInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentSfdcInstances = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/sfdcInstances',
    tags: ['projects'],
    description:
      'Creates an sfdc instance record. Store the sfdc instance in Spanner. Returns the sfdc instance.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'authConfigId?': type('string[]').describe(
        'A list of AuthConfigs that can be tried to open the channel to SFDC',
      ),
      'createTime?': type('string').describe('Output only. Time when the instance is created'),
      'deleteTime?': type('string').describe(
        'Output only. Time when the instance was deleted. Empty if not deleted.',
      ),
      'description?': type('string').describe('A description of the sfdc instance.'),
      'displayName?': type('string').describe(
        'User selected unique name/alias to easily reference an instance.',
      ),
      'name?': type('string').describe(
        'Resource name of the SFDC instance projects/{project}/locations/{location}/sfdcInstances/{sfdcInstance}.',
      ),
      'serviceAuthority?': type('string').describe(
        'URL used for API calls after authentication (the login authority is configured within the referenced AuthConfig).',
      ),
      'sfdcOrgId?': type('string').describe('The SFDC Org Id. This is defined in salesforce.'),
      'updateTime?': type('string').describe(
        'Output only. Time when the instance was last updated',
      ),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaSfdcInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentSuspensions = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/suspensions',
    tags: ['projects'],
    description:
      '* Lists suspensions associated with a specific execution. Only those with permissions to resolve the relevant suspensions will be able to view them.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaListSuspensionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentVersions = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/versions',
    tags: ['projects'],
    description: 'Returns the list of all integration versions in the specified project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'fieldMask?': type('string'),
      'filter?': type('string'),
      'orderBy?': type('string'),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaListIntegrationVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentVersions = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/versions',
    tags: ['projects'],
    description: 'Create a integration with a draft version in the specified project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'newIntegration?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createTime?': type('string').describe('Output only. Auto-generated.'),
      'databasePersistencePolicy?': type(
        "'DATABASE_PERSISTENCE_POLICY_UNSPECIFIED' | 'DATABASE_PERSISTENCE_DISABLED'",
      ).describe(
        'Optional. Flag to disable database persistence for execution data, including event execution info, execution export info, execution metadata index and execution param index.',
      ),
      'description?': type('string').describe('Optional. The integration description.'),
      'errorCatcherConfigs?': type(GoogleCloudIntegrationsV1alphaErrorCatcherConfigSchema)
        .array()
        .describe("Optional. Error Catch Task configuration for the integration. It's optional."),
      'integrationParameters?': type(GoogleCloudIntegrationsV1alphaIntegrationParameterSchema)
        .array()
        .describe(
          'Optional. Parameters that are expected to be passed to the integration when an event is triggered. This consists of all the parameters that are expected in the integration execution. This gives the user the ability to provide default values, add information like PII and also provide data types of each parameter.',
        ),
      'integrationParametersInternal?': EnterpriseCrmFrontendsEventbusProtoWorkflowParametersSchema,
      'lastModifierEmail?': type('string').describe(
        "Optional. The last modifier's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      ),
      'lockHolder?': type('string').describe(
        "Optional. The edit lock holder's email address. Generated based on the End User Credentials/LOAS role of the user making the call.",
      ),
      'name?': type('string').describe('Output only. Auto-generated primary key.'),
      'origin?': type(
        "'UNSPECIFIED' | 'UI' | 'PIPER_V2' | 'PIPER_V3' | 'APPLICATION_IP_PROVISIONING'",
      ).describe('Optional. The origin that indicates where this integration is coming from.'),
      'parentTemplateId?': type('string').describe(
        'Optional. The id of the template which was used to create this integration_version.',
      ),
      'runAsServiceAccount?': type('string').describe(
        'Optional. The run-as service account email, if set and auth config is not configured, that will be used to generate auth token to be used in Connector task, Rest caller task and Cloud function task.',
      ),
      'snapshotNumber?': type('string').describe(
        'Optional. An increasing sequence that is set when a new snapshot is created. The last created snapshot can be identified by [workflow_name, org_id latest(snapshot_number)]. However, last created snapshot need not be same as the HEAD. So users should always use "HEAD" tag to identify the head.',
      ),
      'state?': type(
        "'INTEGRATION_STATE_UNSPECIFIED' | 'DRAFT' | 'ACTIVE' | 'ARCHIVED' | 'SNAPSHOT'",
      ).describe('Output only. User should not set it as an input.'),
      'status?': type("'UNKNOWN' | 'DRAFT' | 'ACTIVE' | 'ARCHIVED' | 'SNAPSHOT'").describe(
        'Output only. Generated by eventbus. User should not set it as an input.',
      ),
      'taskConfigs?': type(GoogleCloudIntegrationsV1alphaTaskConfigSchema)
        .array()
        .describe(
          "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
        ),
      'taskConfigsInternal?': type(EnterpriseCrmFrontendsEventbusProtoTaskConfigSchema)
        .array()
        .describe(
          "Optional. Task configuration for the integration. It's optional, but the integration doesn't do anything without task_configs.",
        ),
      'teardown?': EnterpriseCrmEventbusProtoTeardownSchema,
      'triggerConfigs?': type(GoogleCloudIntegrationsV1alphaTriggerConfigSchema)
        .array()
        .describe('Optional. Trigger configurations.'),
      'triggerConfigsInternal?': type(EnterpriseCrmFrontendsEventbusProtoTriggerConfigSchema)
        .array()
        .describe('Optional. Trigger configurations.'),
      'updateTime?': type('string').describe('Output only. Auto-generated.'),
      'userLabel?': type('string').describe(
        'Optional. A user-defined label that annotates an integration version. Typically, this is only set when the integration version is created.',
      ),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaIntegrationVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentVersionsUpload = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/versions:upload',
    tags: ['projects'],
    description:
      'Uploads an integration. The content can be a previously downloaded integration. Performs the same function as CreateDraftIntegrationVersion, but accepts input in a string format, which holds the complete representation of the IntegrationVersion content.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'content?': type('string').describe('The textproto of the integration_version.'),
      'fileFormat?': type("'FILE_FORMAT_UNSPECIFIED' | 'JSON' | 'YAML'").describe(
        'File format for upload request.',
      ),
    }),
  )
  .output(GoogleCloudIntegrationsV1alphaUploadIntegrationVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
