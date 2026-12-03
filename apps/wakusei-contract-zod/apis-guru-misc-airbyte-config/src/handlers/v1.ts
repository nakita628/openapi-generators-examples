import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1AttemptSaveStats = os.postV1AttemptSaveStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AttemptSaveSyncConfig = os.postV1AttemptSaveSyncConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AttemptSetWorkflowInAttempt = os.postV1AttemptSetWorkflowInAttempt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsCreate = os.postV1ConnectionsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsDelete = os.postV1ConnectionsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsGet = os.postV1ConnectionsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsList = os.postV1ConnectionsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsListAll = os.postV1ConnectionsListAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsReset = os.postV1ConnectionsReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsSearch = os.postV1ConnectionsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsSync = os.postV1ConnectionsSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsUpdate = os.postV1ConnectionsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionSpecificationsGet =
  os.postV1DestinationDefinitionSpecificationsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsCreateCustom =
  os.postV1DestinationDefinitionsCreateCustom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsDelete = os.postV1DestinationDefinitionsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationDefinitionsGet = os.postV1DestinationDefinitionsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationDefinitionsGetForWorkspace =
  os.postV1DestinationDefinitionsGetForWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsGrantDefinition =
  os.postV1DestinationDefinitionsGrantDefinition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsList = os.postV1DestinationDefinitionsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationDefinitionsListForWorkspace =
  os.postV1DestinationDefinitionsListForWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsListLatest =
  os.postV1DestinationDefinitionsListLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsListPrivate =
  os.postV1DestinationDefinitionsListPrivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsRevokeDefinition =
  os.postV1DestinationDefinitionsRevokeDefinition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsUpdate = os.postV1DestinationDefinitionsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationOauthsCompleteOauth = os.postV1DestinationOauthsCompleteOauth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationOauthsGetConsentUrl = os.postV1DestinationOauthsGetConsentUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationOauthsOauthParamsCreate =
  os.postV1DestinationOauthsOauthParamsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsCheckConnection = os.postV1DestinationsCheckConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationsCheckConnectionForUpdate =
  os.postV1DestinationsCheckConnectionForUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsClone = os.postV1DestinationsClone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsCreate = os.postV1DestinationsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsDelete = os.postV1DestinationsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsGet = os.postV1DestinationsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsList = os.postV1DestinationsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsSearch = os.postV1DestinationsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsUpdate = os.postV1DestinationsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Health = os.getV1Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsCancel = os.postV1JobsCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsGet = os.postV1JobsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsGetDebugInfo = os.postV1JobsGetDebugInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsGetLastReplicationJob = os.postV1JobsGetLastReplicationJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsGetLight = os.postV1JobsGetLight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsGetNormalizationStatus = os.postV1JobsGetNormalizationStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsList = os.postV1JobsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1LogsGet = os.postV1LogsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NotificationsTry = os.postV1NotificationsTry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Openapi = os.getV1Openapi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsCheck = os.postV1OperationsCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsCreate = os.postV1OperationsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsDelete = os.postV1OperationsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsGet = os.postV1OperationsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsList = os.postV1OperationsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsUpdate = os.postV1OperationsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SchedulerDestinationsCheckConnection =
  os.postV1SchedulerDestinationsCheckConnection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SchedulerSourcesCheckConnection =
  os.postV1SchedulerSourcesCheckConnection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SchedulerSourcesDiscoverSchema = os.postV1SchedulerSourcesDiscoverSchema.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionSpecificationsGet =
  os.postV1SourceDefinitionSpecificationsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionsCreateCustom = os.postV1SourceDefinitionsCreateCustom.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsDelete = os.postV1SourceDefinitionsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsGet = os.postV1SourceDefinitionsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsGetForWorkspace =
  os.postV1SourceDefinitionsGetForWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionsGrantDefinition =
  os.postV1SourceDefinitionsGrantDefinition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionsList = os.postV1SourceDefinitionsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsListForWorkspace =
  os.postV1SourceDefinitionsListForWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionsListLatest = os.postV1SourceDefinitionsListLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsListPrivate = os.postV1SourceDefinitionsListPrivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsRevokeDefinition =
  os.postV1SourceDefinitionsRevokeDefinition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionsUpdate = os.postV1SourceDefinitionsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceOauthsCompleteOauth = os.postV1SourceOauthsCompleteOauth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceOauthsGetConsentUrl = os.postV1SourceOauthsGetConsentUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceOauthsOauthParamsCreate = os.postV1SourceOauthsOauthParamsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesCheckConnection = os.postV1SourcesCheckConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesCheckConnectionForUpdate =
  os.postV1SourcesCheckConnectionForUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesClone = os.postV1SourcesClone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesCreate = os.postV1SourcesCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesDelete = os.postV1SourcesDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesDiscoverSchema = os.postV1SourcesDiscoverSchema.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesGet = os.postV1SourcesGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesList = os.postV1SourcesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesMostRecentSourceActorCatalog =
  os.postV1SourcesMostRecentSourceActorCatalog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesSearch = os.postV1SourcesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesUpdate = os.postV1SourcesUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesWriteDiscoverCatalogResult =
  os.postV1SourcesWriteDiscoverCatalogResult.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StateCreateOrUpdate = os.postV1StateCreateOrUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1StateGet = os.postV1StateGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WebBackendCheckUpdates = os.postV1WebBackendCheckUpdates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendConnectionsCreate = os.postV1WebBackendConnectionsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendConnectionsGet = os.postV1WebBackendConnectionsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendConnectionsList = os.postV1WebBackendConnectionsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendConnectionsUpdate = os.postV1WebBackendConnectionsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendGeographiesList = os.postV1WebBackendGeographiesList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendStateGetType = os.postV1WebBackendStateGetType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendWorkspaceState = os.postV1WebBackendWorkspaceState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesCreate = os.postV1WorkspacesCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesDelete = os.postV1WorkspacesDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesGet = os.postV1WorkspacesGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesGetByConnectionId = os.postV1WorkspacesGetByConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesGetBySlug = os.postV1WorkspacesGetBySlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesList = os.postV1WorkspacesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesTagFeedbackStatusAsDone =
  os.postV1WorkspacesTagFeedbackStatusAsDone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesUpdate = os.postV1WorkspacesUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesUpdateName = os.postV1WorkspacesUpdateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
