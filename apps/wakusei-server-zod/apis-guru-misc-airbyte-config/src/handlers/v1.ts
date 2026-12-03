import { os } from '@orpc/server'
import {
  ActorCatalogWithUpdatedAtSchema,
  AttemptNormalizationStatusReadListSchema,
  CheckConnectionReadSchema,
  CheckOperationReadSchema,
  CompleteDestinationOAuthRequestSchema,
  CompleteOAuthResponseSchema,
  CompleteSourceOauthRequestSchema,
  ConnectionCreateSchema,
  ConnectionIdRequestBodySchema,
  ConnectionReadListSchema,
  ConnectionReadSchema,
  ConnectionSearchSchema,
  ConnectionStateCreateOrUpdateSchema,
  ConnectionStateSchema,
  ConnectionStateTypeSchema,
  ConnectionUpdateSchema,
  CustomDestinationDefinitionCreateSchema,
  CustomSourceDefinitionCreateSchema,
  DestinationCloneRequestBodySchema,
  DestinationCoreConfigSchema,
  DestinationCreateSchema,
  DestinationDefinitionIdRequestBodySchema,
  DestinationDefinitionIdWithWorkspaceIdSchema,
  DestinationDefinitionReadListSchema,
  DestinationDefinitionReadSchema,
  DestinationDefinitionSpecificationReadSchema,
  DestinationDefinitionUpdateSchema,
  DestinationIdRequestBodySchema,
  DestinationOauthConsentRequestSchema,
  DestinationReadListSchema,
  DestinationReadSchema,
  DestinationSearchSchema,
  DestinationUpdateSchema,
  DiscoverCatalogResultSchema,
  HealthCheckReadSchema,
  InternalOperationResultSchema,
  JobDebugInfoReadSchema,
  JobIdRequestBodySchema,
  JobInfoLightReadSchema,
  JobInfoReadSchema,
  JobListRequestBodySchema,
  JobOptionalReadSchema,
  JobReadListSchema,
  LogsRequestBodySchema,
  NotificationReadSchema,
  NotificationSchema,
  OAuthConsentReadSchema,
  OperationCreateSchema,
  OperationIdRequestBodySchema,
  OperationReadListSchema,
  OperationReadSchema,
  OperationUpdateSchema,
  OperatorConfigurationSchema,
  PrivateDestinationDefinitionReadListSchema,
  PrivateDestinationDefinitionReadSchema,
  PrivateSourceDefinitionReadListSchema,
  PrivateSourceDefinitionReadSchema,
  SaveAttemptSyncConfigRequestBodySchema,
  SaveStatsRequestBodySchema,
  SetInstancewideDestinationOauthParamsRequestBodySchema,
  SetInstancewideSourceOauthParamsRequestBodySchema,
  SetWorkflowInAttemptRequestBodySchema,
  SlugRequestBodySchema,
  SourceCloneRequestBodySchema,
  SourceCoreConfigSchema,
  SourceCreateSchema,
  SourceDefinitionIdRequestBodySchema,
  SourceDefinitionIdWithWorkspaceIdSchema,
  SourceDefinitionReadListSchema,
  SourceDefinitionReadSchema,
  SourceDefinitionSpecificationReadSchema,
  SourceDefinitionUpdateSchema,
  SourceDiscoverSchemaReadSchema,
  SourceDiscoverSchemaRequestBodySchema,
  SourceDiscoverSchemaWriteRequestBodySchema,
  SourceIdRequestBodySchema,
  SourceOauthConsentRequestSchema,
  SourceReadListSchema,
  SourceReadSchema,
  SourceSearchSchema,
  SourceUpdateSchema,
  WebBackendCheckUpdatesReadSchema,
  WebBackendConnectionCreateSchema,
  WebBackendConnectionListRequestBodySchema,
  WebBackendConnectionReadListSchema,
  WebBackendConnectionReadSchema,
  WebBackendConnectionRequestBodySchema,
  WebBackendConnectionUpdateSchema,
  WebBackendGeographiesListResultSchema,
  WebBackendWorkspaceStateResultSchema,
  WebBackendWorkspaceStateSchema,
  WorkspaceCreateSchema,
  WorkspaceGiveFeedbackSchema,
  WorkspaceIdRequestBodySchema,
  WorkspaceReadListSchema,
  WorkspaceReadSchema,
  WorkspaceUpdateNameSchema,
  WorkspaceUpdateSchema,
} from '../components'

export const postV1AttemptSaveStats = os
  .route({
    method: 'POST',
    path: '/v1/attempt/save_stats',
    tags: ['attempt', 'internal'],
    summary: 'For worker to set sync stats of a running attempt.',
    successDescription: 'Successful Operation',
  })
  .input(SaveStatsRequestBodySchema)
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AttemptSaveSyncConfig = os
  .route({
    method: 'POST',
    path: '/v1/attempt/save_sync_config',
    tags: ['attempt', 'internal'],
    summary: 'For worker to save the AttemptSyncConfig for an attempt.',
    successDescription: 'Successful Operation',
  })
  .input(SaveAttemptSyncConfigRequestBodySchema)
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AttemptSetWorkflowInAttempt = os
  .route({
    method: 'POST',
    path: '/v1/attempt/set_workflow_in_attempt',
    tags: ['attempt', 'internal'],
    summary: 'For worker to register the workflow id in attempt.',
    successDescription: 'Successful Operation',
  })
  .input(SetWorkflowInAttemptRequestBodySchema)
  .output(InternalOperationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsCreate = os
  .route({
    method: 'POST',
    path: '/v1/connections/create',
    tags: ['connection'],
    summary: 'Create a connection between a source and a destination',
    successDescription: 'Successful operation',
  })
  .input(ConnectionCreateSchema)
  .output(ConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsDelete = os
  .route({
    method: 'POST',
    path: '/v1/connections/delete',
    tags: ['connection'],
    summary: 'Delete a connection',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(ConnectionIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsGet = os
  .route({
    method: 'POST',
    path: '/v1/connections/get',
    tags: ['connection'],
    summary: 'Get a connection',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(ConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsList = os
  .route({
    method: 'POST',
    path: '/v1/connections/list',
    tags: ['connection'],
    summary: 'Returns all connections for a workspace.',
    description: 'List connections for workspace. Does not return deleted connections.',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(ConnectionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsListAll = os
  .route({
    method: 'POST',
    path: '/v1/connections/list_all',
    tags: ['connection'],
    summary: 'Returns all connections for a workspace, including deleted connections.',
    description: 'List connections for workspace, including deleted connections.',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(ConnectionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsReset = os
  .route({
    method: 'POST',
    path: '/v1/connections/reset',
    tags: ['connection'],
    summary:
      'Reset the data for the connection. Deletes data generated by the connection in the destination. Resets any cursors back to initial state.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsSearch = os
  .route({
    method: 'POST',
    path: '/v1/connections/search',
    tags: ['connection'],
    summary: 'Search connections',
    successDescription: 'Successful operation',
  })
  .input(ConnectionSearchSchema)
  .output(ConnectionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsSync = os
  .route({
    method: 'POST',
    path: '/v1/connections/sync',
    tags: ['connection'],
    summary: 'Trigger a manual sync of the connection',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectionsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/connections/update',
    tags: ['connection'],
    summary: 'Update a connection',
    description:
      "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
    successDescription: 'Successful operation',
  })
  .input(ConnectionUpdateSchema)
  .output(ConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionSpecificationsGet = os
  .route({
    method: 'POST',
    path: '/v1/destination_definition_specifications/get',
    tags: ['destination_definition_specification'],
    summary: 'Get specification for a destinationDefinition',
    successDescription: 'Successful operation',
  })
  .input(DestinationDefinitionIdWithWorkspaceIdSchema)
  .output(DestinationDefinitionSpecificationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsCreateCustom = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/create_custom',
    tags: ['destination_definition'],
    summary: 'Creates a custom destinationDefinition for the given workspace',
    successDescription: 'Successful operation',
  })
  .input(CustomDestinationDefinitionCreateSchema)
  .output(DestinationDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsDelete = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/delete',
    tags: ['destination_definition'],
    summary: 'Delete a destination definition',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(DestinationDefinitionIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsGet = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/get',
    tags: ['destination_definition'],
    summary: 'Get destinationDefinition',
    successDescription: 'Successful operation',
  })
  .input(DestinationDefinitionIdRequestBodySchema)
  .output(DestinationDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsGetForWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/get_for_workspace',
    tags: ['destination_definition'],
    summary: 'Get a destinationDefinition that is configured for the given workspace',
    successDescription: 'Successful operation',
  })
  .input(DestinationDefinitionIdWithWorkspaceIdSchema)
  .output(DestinationDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsGrantDefinition = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/grant_definition',
    tags: ['destination_definition'],
    summary: 'grant a private, non-custom destinationDefinition to a given workspace',
    successDescription: 'Successful operation',
  })
  .input(DestinationDefinitionIdWithWorkspaceIdSchema)
  .output(PrivateDestinationDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsList = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/list',
    tags: ['destination_definition'],
    summary:
      'List all the destinationDefinitions the current Airbyte deployment is configured to use',
    successDescription: 'Successful operation',
  })
  .output(DestinationDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsListForWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/list_for_workspace',
    tags: ['destination_definition'],
    summary: 'List all the destinationDefinitions the given workspace is configured to use',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(DestinationDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsListLatest = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/list_latest',
    tags: ['destination_definition'],
    summary: 'List the latest destinationDefinitions Airbyte supports',
    description: 'Guaranteed to retrieve the latest information on supported destinations.',
    successDescription: 'Successful operation',
  })
  .output(DestinationDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsListPrivate = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/list_private',
    tags: ['destination_definition'],
    summary:
      "List all private, non-custom destinationDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(PrivateDestinationDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsRevokeDefinition = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/revoke_definition',
    tags: ['destination_definition'],
    summary: 'revoke a grant to a private, non-custom destinationDefinition from a given workspace',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(DestinationDefinitionIdWithWorkspaceIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationDefinitionsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/destination_definitions/update',
    tags: ['destination_definition'],
    summary: 'Update destinationDefinition',
    successDescription: 'Successful operation',
  })
  .input(DestinationDefinitionUpdateSchema)
  .output(DestinationDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationOauthsCompleteOauth = os
  .route({
    method: 'POST',
    path: '/v1/destination_oauths/complete_oauth',
    tags: ['destination_oauth'],
    summary: 'Given a destination def ID generate an access/refresh token etc.',
    successDescription: 'Successful operation',
  })
  .input(CompleteDestinationOAuthRequestSchema)
  .output(CompleteOAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationOauthsGetConsentUrl = os
  .route({
    method: 'POST',
    path: '/v1/destination_oauths/get_consent_url',
    tags: ['destination_oauth'],
    summary:
      'Given a destination connector definition ID, return the URL to the consent screen where to redirect the user to.',
    successDescription: 'Successful operation',
  })
  .input(DestinationOauthConsentRequestSchema)
  .output(OAuthConsentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationOauthsOauthParamsCreate = os
  .route({
    method: 'POST',
    path: '/v1/destination_oauths/oauth_params/create',
    tags: ['destination_oauth'],
    summary:
      "Sets instancewide variables to be used for the oauth flow when creating this destination. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
    successDescription: 'Successful',
  })
  .input(SetInstancewideDestinationOauthParamsRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsCheckConnection = os
  .route({
    method: 'POST',
    path: '/v1/destinations/check_connection',
    tags: ['destination'],
    summary: 'Check connection to the destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationIdRequestBodySchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsCheckConnectionForUpdate = os
  .route({
    method: 'POST',
    path: '/v1/destinations/check_connection_for_update',
    tags: ['destination'],
    summary: 'Check connection for a proposed update to a destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationUpdateSchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsClone = os
  .route({
    method: 'POST',
    path: '/v1/destinations/clone',
    tags: ['destination'],
    summary: 'Clone destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationCloneRequestBodySchema)
  .output(DestinationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsCreate = os
  .route({
    method: 'POST',
    path: '/v1/destinations/create',
    tags: ['destination'],
    summary: 'Create a destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationCreateSchema)
  .output(DestinationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsDelete = os
  .route({
    method: 'POST',
    path: '/v1/destinations/delete',
    tags: ['destination'],
    summary: 'Delete the destination',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(DestinationIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsGet = os
  .route({
    method: 'POST',
    path: '/v1/destinations/get',
    tags: ['destination'],
    summary: 'Get configured destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationIdRequestBodySchema)
  .output(DestinationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsList = os
  .route({
    method: 'POST',
    path: '/v1/destinations/list',
    tags: ['destination'],
    summary: 'List configured destinations for a workspace',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(DestinationReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsSearch = os
  .route({
    method: 'POST',
    path: '/v1/destinations/search',
    tags: ['destination'],
    summary: 'Search destinations',
    successDescription: 'Successful operation',
  })
  .input(DestinationSearchSchema)
  .output(DestinationReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DestinationsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/destinations/update',
    tags: ['destination'],
    summary: 'Update a destination',
    successDescription: 'Successful operation',
  })
  .input(DestinationUpdateSchema)
  .output(DestinationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Health = os
  .route({
    method: 'GET',
    path: '/v1/health',
    tags: ['health'],
    summary: 'Health Check',
    successDescription: 'Successful operation',
  })
  .output(HealthCheckReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsCancel = os
  .route({
    method: 'POST',
    path: '/v1/jobs/cancel',
    tags: ['jobs'],
    summary: 'Cancels a job',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGet = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get',
    tags: ['jobs'],
    summary: 'Get information about a job',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(JobInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGetDebugInfo = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get_debug_info',
    tags: ['jobs'],
    summary: 'Gets all information needed to debug this job',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(JobDebugInfoReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGetLastReplicationJob = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get_last_replication_job',
    tags: ['jobs'],
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(JobOptionalReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGetLight = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get_light',
    tags: ['jobs'],
    summary: 'Get information about a job excluding attempt info and logs',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(JobInfoLightReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsGetNormalizationStatus = os
  .route({
    method: 'POST',
    path: '/v1/jobs/get_normalization_status',
    tags: ['jobs', 'internal'],
    summary: 'Get normalization status to determine if we can bypass normalization phase',
    successDescription: 'Successful operation',
  })
  .input(JobIdRequestBodySchema)
  .output(AttemptNormalizationStatusReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1JobsList = os
  .route({
    method: 'POST',
    path: '/v1/jobs/list',
    tags: ['jobs'],
    summary:
      'Returns recent jobs for a connection. Jobs are returned in descending order by createdAt.',
    successDescription: 'Successful operation',
  })
  .input(JobListRequestBodySchema)
  .output(JobReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1LogsGet = os
  .route({
    method: 'POST',
    path: '/v1/logs/get',
    tags: ['logs'],
    summary: 'Get logs',
    successDescription: 'Returns the log file',
  })
  .input(LogsRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1NotificationsTry = os
  .route({
    method: 'POST',
    path: '/v1/notifications/try',
    tags: ['notifications'],
    summary: 'Try sending a notifications',
    successDescription: 'Successful operation',
  })
  .input(NotificationSchema)
  .output(NotificationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Openapi = os
  .route({
    method: 'GET',
    path: '/v1/openapi',
    tags: ['openapi'],
    summary: 'Returns the openapi specification',
    successDescription: 'Returns the openapi specification file',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsCheck = os
  .route({
    method: 'POST',
    path: '/v1/operations/check',
    tags: ['operation'],
    summary: 'Check if an operation to be created is valid',
    successDescription: 'Successful operation',
  })
  .input(OperatorConfigurationSchema)
  .output(CheckOperationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsCreate = os
  .route({
    method: 'POST',
    path: '/v1/operations/create',
    tags: ['operation'],
    summary: 'Create an operation to be applied as part of a connection pipeline',
    successDescription: 'Successful operation',
  })
  .input(OperationCreateSchema)
  .output(OperationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsDelete = os
  .route({
    method: 'POST',
    path: '/v1/operations/delete',
    tags: ['operation'],
    summary: 'Delete an operation',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(OperationIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsGet = os
  .route({
    method: 'POST',
    path: '/v1/operations/get',
    tags: ['operation'],
    summary: 'Returns an operation',
    successDescription: 'Successful operation',
  })
  .input(OperationIdRequestBodySchema)
  .output(OperationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsList = os
  .route({
    method: 'POST',
    path: '/v1/operations/list',
    tags: ['operation'],
    summary: 'Returns all operations for a connection.',
    description: 'List operations for connection.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(OperationReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1OperationsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/operations/update',
    tags: ['operation'],
    summary: 'Update an operation',
    successDescription: 'Successful operation',
  })
  .input(OperationUpdateSchema)
  .output(OperationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SchedulerDestinationsCheckConnection = os
  .route({
    method: 'POST',
    path: '/v1/scheduler/destinations/check_connection',
    tags: ['scheduler'],
    summary: 'Run check connection for a given destination configuration',
    successDescription: 'Successful operation',
  })
  .input(DestinationCoreConfigSchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SchedulerSourcesCheckConnection = os
  .route({
    method: 'POST',
    path: '/v1/scheduler/sources/check_connection',
    tags: ['scheduler'],
    summary: 'Run check connection for a given source configuration',
    successDescription: 'Successful operation',
  })
  .input(SourceCoreConfigSchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SchedulerSourcesDiscoverSchema = os
  .route({
    method: 'POST',
    path: '/v1/scheduler/sources/discover_schema',
    tags: ['scheduler'],
    summary: 'Run discover schema for a given source a source configuration',
    successDescription: 'Successful operation',
  })
  .input(SourceCoreConfigSchema)
  .output(SourceDiscoverSchemaReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionSpecificationsGet = os
  .route({
    method: 'POST',
    path: '/v1/source_definition_specifications/get',
    tags: ['source_definition_specification'],
    summary: 'Get specification for a SourceDefinition.',
    successDescription: 'Successful operation',
  })
  .input(SourceDefinitionIdWithWorkspaceIdSchema)
  .output(SourceDefinitionSpecificationReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsCreateCustom = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/create_custom',
    tags: ['source_definition'],
    summary: 'Creates a custom sourceDefinition for the given workspace',
    successDescription: 'Successful operation',
  })
  .input(CustomSourceDefinitionCreateSchema)
  .output(SourceDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsDelete = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/delete',
    tags: ['source_definition'],
    summary: 'Delete a source definition',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(SourceDefinitionIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsGet = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/get',
    tags: ['source_definition'],
    summary: 'Get source',
    successDescription: 'Successful operation',
  })
  .input(SourceDefinitionIdRequestBodySchema)
  .output(SourceDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsGetForWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/get_for_workspace',
    tags: ['source_definition'],
    summary: 'Get a sourceDefinition that is configured for the given workspace',
    successDescription: 'Successful operation',
  })
  .input(SourceDefinitionIdWithWorkspaceIdSchema)
  .output(SourceDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsGrantDefinition = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/grant_definition',
    tags: ['source_definition'],
    summary: 'grant a private, non-custom sourceDefinition to a given workspace',
    successDescription: 'Successful operation',
  })
  .input(SourceDefinitionIdWithWorkspaceIdSchema)
  .output(PrivateSourceDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsList = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/list',
    tags: ['source_definition'],
    summary: 'List all the sourceDefinitions the current Airbyte deployment is configured to use',
    successDescription: 'Successful operation',
  })
  .output(SourceDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsListForWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/list_for_workspace',
    tags: ['source_definition'],
    summary: 'List all the sourceDefinitions the given workspace is configured to use',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(SourceDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsListLatest = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/list_latest',
    tags: ['source_definition'],
    summary: 'List the latest sourceDefinitions Airbyte supports',
    description: 'Guaranteed to retrieve the latest information on supported sources.',
    successDescription: 'Successful operation',
  })
  .output(SourceDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsListPrivate = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/list_private',
    tags: ['source_definition'],
    summary:
      "List all private, non-custom sourceDefinitions, and for each indicate whether the given workspace has a grant for using the definition. Used by admins to view and modify a given workspace's grants.",
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(PrivateSourceDefinitionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsRevokeDefinition = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/revoke_definition',
    tags: ['source_definition'],
    summary: 'revoke a grant to a private, non-custom sourceDefinition from a given workspace',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(SourceDefinitionIdWithWorkspaceIdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceDefinitionsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/source_definitions/update',
    tags: ['source_definition'],
    summary: 'Update a sourceDefinition',
    successDescription: 'Successful operation',
  })
  .input(SourceDefinitionUpdateSchema)
  .output(SourceDefinitionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceOauthsCompleteOauth = os
  .route({
    method: 'POST',
    path: '/v1/source_oauths/complete_oauth',
    tags: ['source_oauth'],
    summary: 'Given a source def ID generate an access/refresh token etc.',
    successDescription: 'Successful operation',
  })
  .input(CompleteSourceOauthRequestSchema)
  .output(CompleteOAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceOauthsGetConsentUrl = os
  .route({
    method: 'POST',
    path: '/v1/source_oauths/get_consent_url',
    tags: ['source_oauth'],
    summary:
      'Given a source connector definition ID, return the URL to the consent screen where to redirect the user to.',
    successDescription: 'Successful operation',
  })
  .input(SourceOauthConsentRequestSchema)
  .output(OAuthConsentReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourceOauthsOauthParamsCreate = os
  .route({
    method: 'POST',
    path: '/v1/source_oauths/oauth_params/create',
    tags: ['source_oauth'],
    summary:
      "Sets instancewide variables to be used for the oauth flow when creating this source. When set, these variables will be injected into a connector's configuration before any interaction with the connector image itself. This enables running oauth flows with consistent variables e.g: the company's Google Ads developer_token, client_id, and client_secret without the user having to know about these variables.\n",
    successDescription: 'Successful',
  })
  .input(SetInstancewideSourceOauthParamsRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesCheckConnection = os
  .route({
    method: 'POST',
    path: '/v1/sources/check_connection',
    tags: ['source'],
    summary: 'Check connection to the source',
    successDescription: 'Successful operation',
  })
  .input(SourceIdRequestBodySchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesCheckConnectionForUpdate = os
  .route({
    method: 'POST',
    path: '/v1/sources/check_connection_for_update',
    tags: ['source'],
    summary: 'Check connection for a proposed update to a source',
    successDescription: 'Successful operation',
  })
  .input(SourceUpdateSchema)
  .output(CheckConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesClone = os
  .route({
    method: 'POST',
    path: '/v1/sources/clone',
    tags: ['source'],
    summary: 'Clone source',
    successDescription: 'Successful operation',
  })
  .input(SourceCloneRequestBodySchema)
  .output(SourceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesCreate = os
  .route({
    method: 'POST',
    path: '/v1/sources/create',
    tags: ['source'],
    summary: 'Create a source',
    successDescription: 'Successful operation',
  })
  .input(SourceCreateSchema)
  .output(SourceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesDelete = os
  .route({
    method: 'POST',
    path: '/v1/sources/delete',
    tags: ['source'],
    summary: 'Delete a source',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(SourceIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesDiscoverSchema = os
  .route({
    method: 'POST',
    path: '/v1/sources/discover_schema',
    tags: ['source'],
    summary: 'Discover the schema catalog of the source',
    successDescription: 'Successful operation',
  })
  .input(SourceDiscoverSchemaRequestBodySchema)
  .output(SourceDiscoverSchemaReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesGet = os
  .route({
    method: 'POST',
    path: '/v1/sources/get',
    tags: ['source'],
    summary: 'Get source',
    successDescription: 'Successful operation',
  })
  .input(SourceIdRequestBodySchema)
  .output(SourceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesList = os
  .route({
    method: 'POST',
    path: '/v1/sources/list',
    tags: ['source'],
    summary: 'List sources for workspace',
    description: 'List sources for workspace. Does not return deleted sources.',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(SourceReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesMostRecentSourceActorCatalog = os
  .route({
    method: 'POST',
    path: '/v1/sources/most_recent_source_actor_catalog',
    tags: ['source'],
    summary: 'Get most recent ActorCatalog for source',
    successDescription: 'Successful operation',
  })
  .input(SourceIdRequestBodySchema)
  .output(ActorCatalogWithUpdatedAtSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesSearch = os
  .route({
    method: 'POST',
    path: '/v1/sources/search',
    tags: ['source'],
    summary: 'Search sources',
    successDescription: 'Successful operation',
  })
  .input(SourceSearchSchema)
  .output(SourceReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesUpdate = os
  .route({
    method: 'POST',
    path: '/v1/sources/update',
    tags: ['source'],
    summary: 'Update a source',
    successDescription: 'Successful operation',
  })
  .input(SourceUpdateSchema)
  .output(SourceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SourcesWriteDiscoverCatalogResult = os
  .route({
    method: 'POST',
    path: '/v1/sources/write_discover_catalog_result',
    tags: ['source', 'internal'],
    summary: 'Should only called from worker, to write result from discover activity back to DB.',
    successDescription: 'Successful Operation',
  })
  .input(SourceDiscoverSchemaWriteRequestBodySchema)
  .output(DiscoverCatalogResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StateCreateOrUpdate = os
  .route({
    method: 'POST',
    path: '/v1/state/create_or_update',
    tags: ['state', 'internal'],
    summary: 'Create or update the state for a connection.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionStateCreateOrUpdateSchema)
  .output(ConnectionStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1StateGet = os
  .route({
    method: 'POST',
    path: '/v1/state/get',
    tags: ['state'],
    summary: 'Fetch the current state for a connection.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(ConnectionStateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendCheckUpdates = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/check_updates',
    tags: ['web_backend'],
    summary: 'Returns a summary of source and destination definitions that could be updated.',
    successDescription: 'Successful operation',
  })
  .output(WebBackendCheckUpdatesReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendConnectionsCreate = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/connections/create',
    tags: ['web_backend'],
    summary: 'Create a connection',
    successDescription: 'Successful operation',
  })
  .input(WebBackendConnectionCreateSchema)
  .output(WebBackendConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendConnectionsGet = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/connections/get',
    tags: ['web_backend'],
    summary: 'Get a connection',
    successDescription: 'Successful operation',
  })
  .input(WebBackendConnectionRequestBodySchema)
  .output(WebBackendConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendConnectionsList = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/connections/list',
    tags: ['web_backend'],
    summary: 'Returns all non-deleted connections for a workspace.',
    successDescription: 'Successful operation',
  })
  .input(WebBackendConnectionListRequestBodySchema)
  .output(WebBackendConnectionReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendConnectionsUpdate = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/connections/update',
    tags: ['web_backend'],
    summary: 'Update a connection',
    description:
      "Apply a patch-style update to a connection. Only fields present on the update request body will be updated.\nAny operations that lack an ID will be created. Then, the newly created operationId will be applied to the\nconnection along with the rest of the operationIds in the request body.\nApply a patch-style update to a connection. Only fields present on the update request body will be updated.\nNote that if a catalog is present in the request body, the connection's entire catalog will be replaced\nwith the catalog from the request. This means that to modify a single stream, the entire new catalog\ncontaining the updated stream needs to be sent.\n",
    successDescription: 'Successful operation',
  })
  .input(WebBackendConnectionUpdateSchema)
  .output(WebBackendConnectionReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendGeographiesList = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/geographies/list',
    tags: ['web_backend'],
    summary:
      "Returns available geographies can be selected to run data syncs in a particular geography.\nThe 'auto' entry indicates that the sync will be automatically assigned to a geography according\nto the platform default behavior. Entries other than 'auto' are two-letter country codes that\nfollow the ISO 3166-1 alpha-2 standard.\n",
    description: 'Returns all available geographies in which a data sync can run.',
    successDescription: 'Successful operation',
  })
  .output(WebBackendGeographiesListResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendStateGetType = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/state/get_type',
    tags: ['web_backend'],
    summary: 'Fetch the current state type for a connection.',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(ConnectionStateTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WebBackendWorkspaceState = os
  .route({
    method: 'POST',
    path: '/v1/web_backend/workspace/state',
    tags: ['web_backend'],
    summary: 'Returns the current state of a workspace',
    successDescription: 'Successful operation',
  })
  .input(WebBackendWorkspaceStateSchema)
  .output(WebBackendWorkspaceStateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesCreate = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/create',
    tags: ['workspace'],
    summary: 'Creates a workspace',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceCreateSchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesDelete = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/delete',
    tags: ['workspace'],
    summary: 'Deletes a workspace',
    successStatus: 204,
    successDescription: 'The resource was deleted successfully.',
  })
  .input(WorkspaceIdRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesGet = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/get',
    tags: ['workspace'],
    summary: 'Find workspace by ID',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceIdRequestBodySchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesGetByConnectionId = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/get_by_connection_id',
    tags: ['workspace'],
    summary: 'Find workspace by connection id',
    successDescription: 'Successful operation',
  })
  .input(ConnectionIdRequestBodySchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesGetBySlug = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/get_by_slug',
    tags: ['workspace'],
    summary: 'Find workspace by slug',
    successDescription: 'Successful operation',
  })
  .input(SlugRequestBodySchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesList = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/list',
    tags: ['workspace'],
    summary: 'List all workspaces registered in the current Airbyte deployment',
    successDescription: 'Successful operation',
  })
  .output(WorkspaceReadListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesTagFeedbackStatusAsDone = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/tag_feedback_status_as_done',
    tags: ['workspace'],
    summary: 'Update workspace feedback state',
    successStatus: 204,
    successDescription: 'The feedback state has been properly updated',
  })
  .input(WorkspaceGiveFeedbackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesUpdate = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/update',
    tags: ['workspace'],
    summary: 'Update workspace state',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceUpdateSchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkspacesUpdateName = os
  .route({
    method: 'POST',
    path: '/v1/workspaces/update_name',
    tags: ['workspace'],
    summary: 'Update workspace name',
    successDescription: 'Successful operation',
  })
  .input(WorkspaceUpdateNameSchema)
  .output(WorkspaceReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
