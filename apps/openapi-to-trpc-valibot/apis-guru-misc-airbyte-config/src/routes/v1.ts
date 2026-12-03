import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AttemptSaveStats: t.procedure
    .input(SaveStatsRequestBodySchema)
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptSaveSyncConfig: t.procedure
    .input(SaveAttemptSyncConfigRequestBodySchema)
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AttemptSetWorkflowInAttempt: t.procedure
    .input(SetWorkflowInAttemptRequestBodySchema)
    .output(InternalOperationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsCreate: t.procedure
    .input(ConnectionCreateSchema)
    .output(ConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsDelete: t.procedure.input(ConnectionIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ConnectionsGet: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(ConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsList: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(ConnectionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsListAll: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(ConnectionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsReset: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsSearch: t.procedure
    .input(ConnectionSearchSchema)
    .output(ConnectionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsSync: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectionsUpdate: t.procedure
    .input(ConnectionUpdateSchema)
    .output(ConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionSpecificationsGet: t.procedure
    .input(DestinationDefinitionIdWithWorkspaceIdSchema)
    .output(DestinationDefinitionSpecificationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsCreateCustom: t.procedure
    .input(CustomDestinationDefinitionCreateSchema)
    .output(DestinationDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsDelete: t.procedure
    .input(DestinationDefinitionIdRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGet: t.procedure
    .input(DestinationDefinitionIdRequestBodySchema)
    .output(DestinationDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGetForWorkspace: t.procedure
    .input(DestinationDefinitionIdWithWorkspaceIdSchema)
    .output(DestinationDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsGrantDefinition: t.procedure
    .input(DestinationDefinitionIdWithWorkspaceIdSchema)
    .output(PrivateDestinationDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsList: t.procedure
    .output(DestinationDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListForWorkspace: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(DestinationDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListLatest: t.procedure
    .output(DestinationDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsListPrivate: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(PrivateDestinationDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsRevokeDefinition: t.procedure
    .input(DestinationDefinitionIdWithWorkspaceIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationDefinitionsUpdate: t.procedure
    .input(DestinationDefinitionUpdateSchema)
    .output(DestinationDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsCompleteOauth: t.procedure
    .input(CompleteDestinationOAuthRequestSchema)
    .output(CompleteOAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsGetConsentUrl: t.procedure
    .input(DestinationOauthConsentRequestSchema)
    .output(OAuthConsentReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationOauthsOauthParamsCreate: t.procedure
    .input(SetInstancewideDestinationOauthParamsRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCheckConnection: t.procedure
    .input(DestinationIdRequestBodySchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCheckConnectionForUpdate: t.procedure
    .input(DestinationUpdateSchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsClone: t.procedure
    .input(DestinationCloneRequestBodySchema)
    .output(DestinationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsCreate: t.procedure
    .input(DestinationCreateSchema)
    .output(DestinationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsDelete: t.procedure.input(DestinationIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1DestinationsGet: t.procedure
    .input(DestinationIdRequestBodySchema)
    .output(DestinationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsList: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(DestinationReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsSearch: t.procedure
    .input(DestinationSearchSchema)
    .output(DestinationReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DestinationsUpdate: t.procedure
    .input(DestinationUpdateSchema)
    .output(DestinationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Health: t.procedure.output(HealthCheckReadSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1JobsCancel: t.procedure
    .input(JobIdRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGet: t.procedure
    .input(JobIdRequestBodySchema)
    .output(JobInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetDebugInfo: t.procedure
    .input(JobIdRequestBodySchema)
    .output(JobDebugInfoReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetLastReplicationJob: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(JobOptionalReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetLight: t.procedure
    .input(JobIdRequestBodySchema)
    .output(JobInfoLightReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsGetNormalizationStatus: t.procedure
    .input(JobIdRequestBodySchema)
    .output(AttemptNormalizationStatusReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JobsList: t.procedure
    .input(JobListRequestBodySchema)
    .output(JobReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LogsGet: t.procedure.input(LogsRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1NotificationsTry: t.procedure
    .input(NotificationSchema)
    .output(NotificationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Openapi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OperationsCheck: t.procedure
    .input(OperatorConfigurationSchema)
    .output(CheckOperationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsCreate: t.procedure
    .input(OperationCreateSchema)
    .output(OperationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsDelete: t.procedure.input(OperationIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OperationsGet: t.procedure
    .input(OperationIdRequestBodySchema)
    .output(OperationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsList: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(OperationReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsUpdate: t.procedure
    .input(OperationUpdateSchema)
    .output(OperationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulerDestinationsCheckConnection: t.procedure
    .input(DestinationCoreConfigSchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulerSourcesCheckConnection: t.procedure
    .input(SourceCoreConfigSchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SchedulerSourcesDiscoverSchema: t.procedure
    .input(SourceCoreConfigSchema)
    .output(SourceDiscoverSchemaReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionSpecificationsGet: t.procedure
    .input(SourceDefinitionIdWithWorkspaceIdSchema)
    .output(SourceDefinitionSpecificationReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsCreateCustom: t.procedure
    .input(CustomSourceDefinitionCreateSchema)
    .output(SourceDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsDelete: t.procedure
    .input(SourceDefinitionIdRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGet: t.procedure
    .input(SourceDefinitionIdRequestBodySchema)
    .output(SourceDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGetForWorkspace: t.procedure
    .input(SourceDefinitionIdWithWorkspaceIdSchema)
    .output(SourceDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsGrantDefinition: t.procedure
    .input(SourceDefinitionIdWithWorkspaceIdSchema)
    .output(PrivateSourceDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsList: t.procedure.output(SourceDefinitionReadListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SourceDefinitionsListForWorkspace: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(SourceDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListLatest: t.procedure
    .output(SourceDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsListPrivate: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(PrivateSourceDefinitionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsRevokeDefinition: t.procedure
    .input(SourceDefinitionIdWithWorkspaceIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceDefinitionsUpdate: t.procedure
    .input(SourceDefinitionUpdateSchema)
    .output(SourceDefinitionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsCompleteOauth: t.procedure
    .input(CompleteSourceOauthRequestSchema)
    .output(CompleteOAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsGetConsentUrl: t.procedure
    .input(SourceOauthConsentRequestSchema)
    .output(OAuthConsentReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceOauthsOauthParamsCreate: t.procedure
    .input(SetInstancewideSourceOauthParamsRequestBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCheckConnection: t.procedure
    .input(SourceIdRequestBodySchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCheckConnectionForUpdate: t.procedure
    .input(SourceUpdateSchema)
    .output(CheckConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesClone: t.procedure
    .input(SourceCloneRequestBodySchema)
    .output(SourceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesCreate: t.procedure
    .input(SourceCreateSchema)
    .output(SourceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesDelete: t.procedure.input(SourceIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SourcesDiscoverSchema: t.procedure
    .input(SourceDiscoverSchemaRequestBodySchema)
    .output(SourceDiscoverSchemaReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesGet: t.procedure
    .input(SourceIdRequestBodySchema)
    .output(SourceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesList: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(SourceReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesMostRecentSourceActorCatalog: t.procedure
    .input(SourceIdRequestBodySchema)
    .output(ActorCatalogWithUpdatedAtSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSearch: t.procedure
    .input(SourceSearchSchema)
    .output(SourceReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesUpdate: t.procedure
    .input(SourceUpdateSchema)
    .output(SourceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesWriteDiscoverCatalogResult: t.procedure
    .input(SourceDiscoverSchemaWriteRequestBodySchema)
    .output(DiscoverCatalogResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StateCreateOrUpdate: t.procedure
    .input(ConnectionStateCreateOrUpdateSchema)
    .output(ConnectionStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StateGet: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(ConnectionStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendCheckUpdates: t.procedure
    .output(WebBackendCheckUpdatesReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsCreate: t.procedure
    .input(WebBackendConnectionCreateSchema)
    .output(WebBackendConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsGet: t.procedure
    .input(WebBackendConnectionRequestBodySchema)
    .output(WebBackendConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsList: t.procedure
    .input(WebBackendConnectionListRequestBodySchema)
    .output(WebBackendConnectionReadListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendConnectionsUpdate: t.procedure
    .input(WebBackendConnectionUpdateSchema)
    .output(WebBackendConnectionReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendGeographiesList: t.procedure
    .output(WebBackendGeographiesListResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendStateGetType: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(ConnectionStateTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebBackendWorkspaceState: t.procedure
    .input(WebBackendWorkspaceStateSchema)
    .output(WebBackendWorkspaceStateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesCreate: t.procedure
    .input(WorkspaceCreateSchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesDelete: t.procedure.input(WorkspaceIdRequestBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1WorkspacesGet: t.procedure
    .input(WorkspaceIdRequestBodySchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetByConnectionId: t.procedure
    .input(ConnectionIdRequestBodySchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesGetBySlug: t.procedure
    .input(SlugRequestBodySchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesList: t.procedure.output(WorkspaceReadListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1WorkspacesTagFeedbackStatusAsDone: t.procedure
    .input(WorkspaceGiveFeedbackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesUpdate: t.procedure
    .input(WorkspaceUpdateSchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesUpdateName: t.procedure
    .input(WorkspaceUpdateNameSchema)
    .output(WorkspaceReadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
