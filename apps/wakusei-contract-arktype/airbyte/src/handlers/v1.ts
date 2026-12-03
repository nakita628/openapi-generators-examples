import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1SourcesSourceIdSearch = os.postV1SourcesSourceIdSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationsDestinationIdSearch =
  os.postV1DestinationsDestinationIdSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SourcesSourceIdSearchStatus = os.getV1SourcesSourceIdSearchStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DestinationsDestinationIdSearchStatus =
  os.getV1DestinationsDestinationIdSearchStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SourcesSourceIdEnablement = os.getV1SourcesSourceIdEnablement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesSourceIdEnablement = os.postV1SourcesSourceIdEnablement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1SourcesSourceIdEnablement = os.putV1SourcesSourceIdEnablement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1SourcesSourceIdEnablement = os.deleteV1SourcesSourceIdEnablement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DestinationsDestinationIdEnablement =
  os.getV1DestinationsDestinationIdEnablement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsDestinationIdEnablement =
  os.postV1DestinationsDestinationIdEnablement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1DestinationsDestinationIdEnablement =
  os.putV1DestinationsDestinationIdEnablement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DestinationsDestinationIdEnablement =
  os.deleteV1DestinationsDestinationIdEnablement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ConnectionsConnectionIdEnablement =
  os.getV1ConnectionsConnectionIdEnablement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsConnectionIdEnablement =
  os.postV1ConnectionsConnectionIdEnablement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ConnectionsConnectionIdEnablement =
  os.putV1ConnectionsConnectionIdEnablement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ConnectionsConnectionIdEnablement =
  os.deleteV1ConnectionsConnectionIdEnablement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsResolveEnablementForSync =
  os.postV1ConnectionsResolveEnablementForSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsConnectionIdBackfill =
  os.postV1ConnectionsConnectionIdBackfill.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesCreate = os.postV1WorkspacesCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesCreateIfNotExist = os.postV1WorkspacesCreateIfNotExist.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesDelete = os.postV1WorkspacesDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesListPaginated = os.postV1WorkspacesListPaginated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesListByOrganizationId = os.postV1WorkspacesListByOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesListByUserId = os.postV1WorkspacesListByUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesGetAvailableDbtJobs = os.postV1WorkspacesGetAvailableDbtJobs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesGet = os.postV1WorkspacesGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesGetBySlug = os.postV1WorkspacesGetBySlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesGetByConnectionId = os.postV1WorkspacesGetByConnectionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesGetByConnectionIdWithTombstone =
  os.postV1WorkspacesGetByConnectionIdWithTombstone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesGetOrganizationInfo = os.postV1WorkspacesGetOrganizationInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesUpdate = os.postV1WorkspacesUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesUpdateName = os.postV1WorkspacesUpdateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesUpdateOrganization = os.postV1WorkspacesUpdateOrganization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WorkspacesGetUsage = os.postV1WorkspacesGetUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesGetDataWorkerAvailability =
  os.postV1WorkspacesGetDataWorkerAvailability.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkspacesTagFeedbackStatusAsDone =
  os.postV1WorkspacesTagFeedbackStatusAsDone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NotificationsTry = os.postV1NotificationsTry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NotificationsTryWebhook = os.postV1NotificationsTryWebhook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsUpdate = os.postV1SourceDefinitionsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsList = os.postV1SourceDefinitionsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsListLatest = os.postV1SourceDefinitionsListLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsGet = os.postV1SourceDefinitionsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsDelete = os.postV1SourceDefinitionsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsListPrivate = os.postV1SourceDefinitionsListPrivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsListForWorkspace =
  os.postV1SourceDefinitionsListForWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionsListEnterpriseSourceStubs =
  os.postV1SourceDefinitionsListEnterpriseSourceStubs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionsListEnterpriseStubsForWorkspace =
  os.postV1SourceDefinitionsListEnterpriseStubsForWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionsCreateCustom = os.postV1SourceDefinitionsCreateCustom.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsGetForWorkspace =
  os.postV1SourceDefinitionsGetForWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionsGetForScope = os.postV1SourceDefinitionsGetForScope.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceDefinitionsGrantDefinition =
  os.postV1SourceDefinitionsGrantDefinition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionsRevokeDefinition =
  os.postV1SourceDefinitionsRevokeDefinition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActorDefinitionVersionsGetForSource =
  os.postV1ActorDefinitionVersionsGetForSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionSpecificationsGet =
  os.postV1SourceDefinitionSpecificationsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceDefinitionSpecificationsGetForSource =
  os.postV1SourceDefinitionSpecificationsGetForSource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActorDefinitionVersionsResolve = os.postV1ActorDefinitionVersionsResolve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ActorDefinitionVersionsGetDefault =
  os.postV1ActorDefinitionVersionsGetDefault.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActorDefinitionsCreate = os.postV1ActorDefinitionsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ActorDefinitionsUpdate = os.postV1ActorDefinitionsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ActorDefinitionsFinish = os.postV1ActorDefinitionsFinish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ActorDefinitionsResult = os.postV1ActorDefinitionsResult.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DeclarativeSourceDefinitionsCreateManifest =
  os.postV1DeclarativeSourceDefinitionsCreateManifest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DeclarativeSourceDefinitionsUpdateActiveManifest =
  os.postV1DeclarativeSourceDefinitionsUpdateActiveManifest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DeclarativeSourceDefinitionsListManifests =
  os.postV1DeclarativeSourceDefinitionsListManifests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsCreate = os.postV1ConnectorBuilderProjectsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorBuilderProjectsPublish =
  os.postV1ConnectorBuilderProjectsPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsGetBaseImage =
  os.postV1ConnectorBuilderProjectsGetBaseImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsUpdate = os.postV1ConnectorBuilderProjectsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorBuilderProjectsDelete = os.postV1ConnectorBuilderProjectsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorBuilderProjectsList = os.postV1ConnectorBuilderProjectsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorBuilderProjectsGetWithManifest =
  os.postV1ConnectorBuilderProjectsGetWithManifest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsGetForDefinitionId =
  os.postV1ConnectorBuilderProjectsGetForDefinitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsUpdateTestingValues =
  os.postV1ConnectorBuilderProjectsUpdateTestingValues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsReadStream =
  os.postV1ConnectorBuilderProjectsReadStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsFullResolve =
  os.postV1ConnectorBuilderProjectsFullResolve.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsResolve =
  os.postV1ConnectorBuilderProjectsResolve.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsCapabilities =
  os.postV1ConnectorBuilderProjectsCapabilities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsFork = os.postV1ConnectorBuilderProjectsFork.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorBuilderProjectsContributeCheck =
  os.postV1ConnectorBuilderProjectsContributeCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsContributeGenerate =
  os.postV1ConnectorBuilderProjectsContributeGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderAssistProcess = os.postV1ConnectorBuilderAssistProcess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorBuilderAssistWarm = os.postV1ConnectorBuilderAssistWarm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorDocumentationGet = os.postV1ConnectorDocumentationGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesCreate = os.postV1SourcesCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesUpdate = os.postV1SourcesUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesPartialUpdate = os.postV1SourcesPartialUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesUpgradeVersion = os.postV1SourcesUpgradeVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesList = os.postV1SourcesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesListPaginated = os.postV1SourcesListPaginated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesGet = os.postV1SourcesGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesGetWithMetadata = os.postV1SourcesGetWithMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesMostRecentSourceActorCatalog =
  os.postV1SourcesMostRecentSourceActorCatalog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesSearch = os.postV1SourcesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesDelete = os.postV1SourcesDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WorkspacesWorkspaceIdSkillsDocs = os.getV1WorkspacesWorkspaceIdSkillsDocs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationsDestinationIdExecute =
  os.postV1DestinationsDestinationIdExecute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesSourceIdExecute = os.postV1SourcesSourceIdExecute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesCheckConnection = os.postV1SourcesCheckConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesCheckConnectionForUpdate =
  os.postV1SourcesCheckConnectionForUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourcesDiscoverSchema = os.postV1SourcesDiscoverSchema.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesApplySchemaChanges = os.postV1SourcesApplySchemaChanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourcesWriteDiscoverCatalogResult =
  os.postV1SourcesWriteDiscoverCatalogResult.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsWriteDiscoverCatalogResult =
  os.postV1DestinationsWriteDiscoverCatalogResult.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsUpdate = os.postV1DestinationDefinitionsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationDefinitionsList = os.postV1DestinationDefinitionsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationDefinitionsListLatest =
  os.postV1DestinationDefinitionsListLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsGet = os.postV1DestinationDefinitionsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationDefinitionsDelete = os.postV1DestinationDefinitionsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationDefinitionsListPrivate =
  os.postV1DestinationDefinitionsListPrivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsListForWorkspace =
  os.postV1DestinationDefinitionsListForWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsListEnterpriseStubsForWorkspace =
  os.postV1DestinationDefinitionsListEnterpriseStubsForWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsCreateCustom =
  os.postV1DestinationDefinitionsCreateCustom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsGetForWorkspace =
  os.postV1DestinationDefinitionsGetForWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsGetForScope =
  os.postV1DestinationDefinitionsGetForScope.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsGrantDefinition =
  os.postV1DestinationDefinitionsGrantDefinition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionsRevokeDefinition =
  os.postV1DestinationDefinitionsRevokeDefinition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActorDefinitionVersionsGetForDestination =
  os.postV1ActorDefinitionVersionsGetForDestination.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionSpecificationsGet =
  os.postV1DestinationDefinitionSpecificationsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationDefinitionSpecificationsGetForDestination =
  os.postV1DestinationDefinitionSpecificationsGetForDestination.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsCreate = os.postV1DestinationsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsUpdate = os.postV1DestinationsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsPartialUpdate = os.postV1DestinationsPartialUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationsUpgradeVersion = os.postV1DestinationsUpgradeVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationsList = os.postV1DestinationsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsListPaginated = os.postV1DestinationsListPaginated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationsGet = os.postV1DestinationsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsDiscoverSchema = os.postV1DestinationsDiscoverSchema.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationsGetCatalogForConnection =
  os.postV1DestinationsGetCatalogForConnection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsSearch = os.postV1DestinationsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsCheckConnection = os.postV1DestinationsCheckConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationsCheckConnectionForUpdate =
  os.postV1DestinationsCheckConnectionForUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DestinationsDelete = os.postV1DestinationsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsCreate = os.postV1ConnectionsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsUpdate = os.postV1ConnectionsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsUpdateWithReason = os.postV1ConnectionsUpdateWithReason.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsList = os.postV1ConnectionsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsListPaginated = os.postV1ConnectionsListPaginated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsListAll = os.postV1ConnectionsListAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsStatus = os.postV1ConnectionsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsSyncProgress = os.postV1ConnectionsSyncProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsHistoryUptime = os.postV1ConnectionsHistoryUptime.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsHistoryData = os.postV1ConnectionsHistoryData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsStreamHistory = os.postV1ConnectionsStreamHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsEventsGet = os.postV1ConnectionsEventsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsEventsList = os.postV1ConnectionsEventsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsEventsListMinimal = os.postV1ConnectionsEventsListMinimal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsEventsBackfill = os.postV1ConnectionsEventsBackfill.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsEventsListForJob = os.postV1ConnectionsEventsListForJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsLastJobPerStream = os.postV1ConnectionsLastJobPerStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsGet = os.postV1ConnectionsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsGetForJob = os.postV1ConnectionsGetForJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsListByActorDefinition =
  os.postV1ConnectionsListByActorDefinition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsApplySchemaChanges = os.postV1ConnectionsApplySchemaChanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsPostprocessDiscoveredCatalog =
  os.postV1ConnectionsPostprocessDiscoveredCatalog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsGetContext = os.postV1ConnectionsGetContext.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1StateGet = os.postV1StateGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StateCreateOrUpdate = os.postV1StateCreateOrUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1StateCreateOrUpdateSafe = os.postV1StateCreateOrUpdateSafe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsSearch = os.postV1ConnectionsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsDelete = os.postV1ConnectionsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsSync = os.postV1ConnectionsSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsReset = os.postV1ConnectionsReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsClear = os.postV1ConnectionsClear.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectionsAutoDisable = os.postV1ConnectionsAutoDisable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsClearStream = os.postV1ConnectionsClearStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsResetStream = os.postV1ConnectionsResetStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectionsRefresh = os.postV1ConnectionsRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsCheck = os.postV1OperationsCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsCreate = os.postV1OperationsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsUpdate = os.postV1OperationsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsList = os.postV1OperationsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsGet = os.postV1OperationsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsDelete = os.postV1OperationsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SchedulerSourcesCheckConnection =
  os.postV1SchedulerSourcesCheckConnection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SchedulerSourcesDiscoverSchema = os.postV1SchedulerSourcesDiscoverSchema.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SchedulerDestinationsCheckConnection =
  os.postV1SchedulerDestinationsCheckConnection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceOauthsOauthParamsCreate = os.postV1SourceOauthsOauthParamsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceOauthsGetConsentUrl = os.postV1SourceOauthsGetConsentUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SourceOauthsGetEmbeddedConsentUrl =
  os.postV1SourceOauthsGetEmbeddedConsentUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorBuilderProjectsGetOauthConsentUrl =
  os.postV1ConnectorBuilderProjectsGetOauthConsentUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceOauthsCompleteOauth = os.postV1SourceOauthsCompleteOauth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorBuilderProjectsCompleteOauth =
  os.postV1ConnectorBuilderProjectsCompleteOauth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceOauthsRevoke = os.postV1SourceOauthsRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceOauthsGetScopes = os.postV1SourceOauthsGetScopes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationOauthsGetConsentUrl = os.postV1DestinationOauthsGetConsentUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationOauthsCompleteOauth = os.postV1DestinationOauthsCompleteOauth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DestinationOauthsOauthParamsCreate =
  os.postV1DestinationOauthsOauthParamsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WebBackendCheckUpdates = os.postV1WebBackendCheckUpdates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendMappersValidate = os.postV1WebBackendMappersValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendConnectionsList = os.postV1WebBackendConnectionsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendConnectionsStatusCounts =
  os.postV1WebBackendConnectionsStatusCounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WebBackendConnectionsGet = os.postV1WebBackendConnectionsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendConnectionsCreate = os.postV1WebBackendConnectionsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendConnectionsUpdate = os.postV1WebBackendConnectionsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendDescribeCronExpression =
  os.postV1WebBackendDescribeCronExpression.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WebBackendStateGetType = os.postV1WebBackendStateGetType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1WebBackendWorkspaceState = os.postV1WebBackendWorkspaceState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1WebBackendConfig = os.getV1WebBackendConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsCreate = os.postV1JobsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsJobSuccessWithAttemptNumber =
  os.postV1JobsJobSuccessWithAttemptNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsList = os.postV1JobsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsListForWorkspaces = os.postV1JobsListForWorkspaces.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsGet = os.postV1JobsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsGetLastReplicationJob = os.postV1JobsGetLastReplicationJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsGetLastReplicationJobWithCancel =
  os.postV1JobsGetLastReplicationJobWithCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsGetWithoutLogs = os.postV1JobsGetWithoutLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsGetLight = os.postV1JobsGetLight.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsCancel = os.postV1JobsCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsGetDebugInfo = os.postV1JobsGetDebugInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsGetInput = os.postV1JobsGetInput.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsFailNonTerminal = os.postV1JobsFailNonTerminal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsReportJobStart = os.postV1JobsReportJobStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsSetJobQueued = os.postV1JobsSetJobQueued.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsCancelQueuedJob = os.postV1JobsCancelQueuedJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsCheckDataWorkerCapacity = os.postV1JobsCheckDataWorkerCapacity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsGetWebhookConfig = os.postV1JobsGetWebhookConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsJobFailure = os.postV1JobsJobFailure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsDeleteStreamResetRecords = os.postV1JobsDeleteStreamResetRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsExplain = os.postV1JobsExplain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsEvaluateOutlier = os.postV1JobsEvaluateOutlier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsFinalize = os.postV1JobsFinalize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1UsersGet = os.postV1UsersGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1UsersGetByAuthId = os.postV1UsersGetByAuthId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1UsersGetByEmail = os.postV1UsersGetByEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1UsersGetOrCreateByAuthId = os.postV1UsersGetOrCreateByAuthId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1UsersUpdate = os.postV1UsersUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1UsersDelete = os.postV1UsersDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1UsersListAccessInfoByWorkspaceId =
  os.postV1UsersListAccessInfoByWorkspaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1UsersListByOrganizationId = os.postV1UsersListByOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1UsersListInstanceAdmin = os.postV1UsersListInstanceAdmin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PermissionsCreate = os.postV1PermissionsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PermissionsGet = os.postV1PermissionsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PermissionsCheck = os.postV1PermissionsCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PermissionsCheckMultipleWorkspaces =
  os.postV1PermissionsCheckMultipleWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PermissionsUpdate = os.postV1PermissionsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SecretsPersistenceConfigGet = os.postV1SecretsPersistenceConfigGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SecretsPersistenceConfigCreateOrUpdate =
  os.postV1SecretsPersistenceConfigCreateOrUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SecretStorageCreate = os.postV1SecretStorageCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SecretStorageList = os.postV1SecretStorageList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SecretStorageDelete = os.postV1SecretStorageDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SecretStorageGet = os.postV1SecretStorageGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SecretStorageMigrate = os.postV1SecretStorageMigrate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PermissionsDelete = os.postV1PermissionsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PermissionsDeleteUserFromWorkspace =
  os.postV1PermissionsDeleteUserFromWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PermissionsListByUser = os.postV1PermissionsListByUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Health = os.getV1Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Openapi = os.getV1Openapi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AttemptCreateNewAttemptNumber = os.postV1AttemptCreateNewAttemptNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AttemptSaveStreamMetadata = os.postV1AttemptSaveStreamMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AttemptSaveStats = os.postV1AttemptSaveStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AttemptSaveSyncConfig = os.postV1AttemptSaveSyncConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AttemptFail = os.postV1AttemptFail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AttemptGetCombinedStats = os.postV1AttemptGetCombinedStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AttemptGetForJob = os.postV1AttemptGetForJob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StreamStatusesList = os.postV1StreamStatusesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StreamStatusesLatestPerRunState =
  os.postV1StreamStatusesLatestPerRunState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StreamStatusesCreate = os.postV1StreamStatusesCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1StreamStatusesUpdate = os.postV1StreamStatusesUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InstanceConfiguration = os.getV1InstanceConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1InstanceConfigurationSetup = os.postV1InstanceConfigurationSetup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsRetryStatesCreateOrUpdate = os.postV1JobsRetryStatesCreateOrUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsRetryStatesGet = os.postV1JobsRetryStatesGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JobsDidPreviousJobSucceed = os.postV1JobsDidPreviousJobSucceed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JobsPersistCancellation = os.postV1JobsPersistCancellation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingCustomerPortal = os.postV1BillingCustomerPortal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingBackfillUsage = os.postV1BillingBackfillUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingHandleWebhook = os.postV1BillingHandleWebhook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingListInvoices = os.postV1BillingListInvoices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingPaymentInformation = os.postV1BillingPaymentInformation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingSubscriptionInfo = os.postV1BillingSubscriptionInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingTrialStatus = os.postV1BillingTrialStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BillingCancelSubscription = os.postV1BillingCancelSubscription.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingUnscheduleCancelSubscription =
  os.postV1BillingUnscheduleCancelSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BillingUnschedulePlanChange = os.postV1BillingUnschedulePlanChange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingDisableDelinquentWorkspaces =
  os.postV1BillingDisableDelinquentWorkspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BillingNotificationSettingsGet = os.postV1BillingNotificationSettingsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillingNotificationSettingsUpdate =
  os.postV1BillingNotificationSettingsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationPaymentConfigOrganizationId =
  os.getV1OrganizationPaymentConfigOrganizationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationPaymentConfig = os.postV1OrganizationPaymentConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrganizationPaymentConfigOrganizationIdEndGracePeriod =
  os.postV1OrganizationPaymentConfigOrganizationIdEndGracePeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsGet = os.postV1OrganizationsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsGetSemanticSearchEnablement =
  os.postV1OrganizationsGetSemanticSearchEnablement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsUpdateSemanticSearchEnablement =
  os.postV1OrganizationsUpdateSemanticSearchEnablement.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsOnboardingUpdate = os.postV1OrganizationsOnboardingUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrganizationsOnboardingSendMobileHandoffEmail =
  os.postV1OrganizationsOnboardingSendMobileHandoffEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsCreate = os.postV1OrganizationsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrganizationsUpdate = os.postV1OrganizationsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrganizationsAgenticStatus = os.postV1OrganizationsAgenticStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrganizationsDelete = os.postV1OrganizationsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrganizationsListByUserId = os.postV1OrganizationsListByUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrganizationsGetUsage = os.postV1OrganizationsGetUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrganizationsGetDataWorkerUsage =
  os.postV1OrganizationsGetDataWorkerUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsListSummaries = os.postV1OrganizationsListSummaries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrganizationsGetOrganizationInfo =
  os.postV1OrganizationsGetOrganizationInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GroupsList = os.postV1GroupsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GroupsGet = os.postV1GroupsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GroupsCreate = os.postV1GroupsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GroupsUpdate = os.postV1GroupsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GroupsDelete = os.postV1GroupsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GroupsListMembers = os.postV1GroupsListMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GroupsAddMember = os.postV1GroupsAddMember.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GroupsRemoveMember = os.postV1GroupsRemoveMember.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GroupPermissionsList = os.postV1GroupPermissionsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1GroupPermissionsCreate = os.postV1GroupPermissionsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1GroupPermissionsDelete = os.postV1GroupPermissionsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DomainVerificationsListPending = os.postV1DomainVerificationsListPending.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DomainVerificationsCheck = os.postV1DomainVerificationsCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DeploymentMetadata = os.postV1DeploymentMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ApplicationsList = os.postV1ApplicationsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ApplicationsDelete = os.postV1ApplicationsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ApplicationsCreate = os.postV1ApplicationsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ApplicationsToken = os.postV1ApplicationsToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ScopedConfigurationList = os.postV1ScopedConfigurationList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ScopedConfigurationGetContext = os.postV1ScopedConfigurationGetContext.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ScopedConfigurationCreate = os.postV1ScopedConfigurationCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ScopedConfigurationGet = os.postV1ScopedConfigurationGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ScopedConfigurationUpdate = os.postV1ScopedConfigurationUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ScopedConfigurationDelete = os.postV1ScopedConfigurationDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorRolloutList = os.postV1ConnectorRolloutList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorRolloutListByActorDefinitionId =
  os.postV1ConnectorRolloutListByActorDefinitionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorRolloutListAll = os.postV1ConnectorRolloutListAll.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorRolloutGet = os.postV1ConnectorRolloutGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorRolloutGetActorSyncInfo =
  os.postV1ConnectorRolloutGetActorSyncInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ConnectorRolloutStart = os.postV1ConnectorRolloutStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorRolloutRollout = os.postV1ConnectorRolloutRollout.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorRolloutUpdateState = os.postV1ConnectorRolloutUpdateState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorRolloutFinalize = os.postV1ConnectorRolloutFinalize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorRolloutManualStart = os.postV1ConnectorRolloutManualStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorRolloutManualRollout = os.postV1ConnectorRolloutManualRollout.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorRolloutManualFinalize = os.postV1ConnectorRolloutManualFinalize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ConnectorRolloutManualPause = os.postV1ConnectorRolloutManualPause.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EntitlementsIsEntitled = os.postV1EntitlementsIsEntitled.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EntitlementsGetEntitlements = os.postV1EntitlementsGetEntitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EntitlementsListPlans = os.postV1EntitlementsListPlans.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EntitlementsUpdatePlan = os.postV1EntitlementsUpdatePlan.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1UserInvitationsCreate = os.postV1UserInvitationsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1UserInvitationsByCodeInviteCode = os.getV1UserInvitationsByCodeInviteCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1UserInvitationsListPending = os.postV1UserInvitationsListPending.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1UserInvitationsAccept = os.postV1UserInvitationsAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1UserInvitationsDecline = os.postV1UserInvitationsDecline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1UserInvitationsCancel = os.postV1UserInvitationsCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TagsList = os.postV1TagsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TagsUpdate = os.postV1TagsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TagsDelete = os.postV1TagsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TagsCreate = os.postV1TagsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DiagnosticToolGenerateReport = os.postV1DiagnosticToolGenerateReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Signal = os.postV1Signal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CatalogsDiff = os.postV1CatalogsDiff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CommandsRunCheck = os.postV1CommandsRunCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CommandsRunDiscover = os.postV1CommandsRunDiscover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CommandsRunConnect = os.postV1CommandsRunConnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CommandsRunReplicate = os.postV1CommandsRunReplicate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CommandsRunSpec = os.postV1CommandsRunSpec.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CommandsOutputCheck = os.postV1CommandsOutputCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CommandsOutputConnect = os.postV1CommandsOutputConnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CommandsOutputDiscover = os.postV1CommandsOutputDiscover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CommandsOutputReplicate = os.postV1CommandsOutputReplicate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CommandsOutputSpec = os.postV1CommandsOutputSpec.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CommandsStatus = os.postV1CommandsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CommandsGet = os.postV1CommandsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CommandsCancel = os.postV1CommandsCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WorkloadOutputWrite = os.postV1WorkloadOutputWrite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataplaneGroupCreate = os.postV1DataplaneGroupCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataplaneGroupUpdate = os.postV1DataplaneGroupUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataplaneGroupDelete = os.postV1DataplaneGroupDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataplaneGroupList = os.postV1DataplaneGroupList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataWorkerAllocationList = os.postV1DataWorkerAllocationList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataWorkerAllocationGet = os.postV1DataWorkerAllocationGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataWorkerAllocationReallocate = os.postV1DataWorkerAllocationReallocate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataWorkerAllocationAddCapacity =
  os.postV1DataWorkerAllocationAddCapacity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataWorkerAllocationRemoveCapacity =
  os.postV1DataWorkerAllocationRemoveCapacity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataplanesCreate = os.postV1DataplanesCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataplanesUpdate = os.postV1DataplanesUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataplanesDelete = os.postV1DataplanesDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataplanesList = os.postV1DataplanesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataplanesToken = os.postV1DataplanesToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataplanesHeartbeat = os.postV1DataplanesHeartbeat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataplanesSecretStoragesList = os.postV1DataplanesSecretStoragesList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DataplanesHealth = os.postV1DataplanesHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DataplanesInitialize = os.postV1DataplanesInitialize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SsoConfigGet = os.postV1SsoConfigGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SsoConfigCreate = os.postV1SsoConfigCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SsoConfigDelete = os.postV1SsoConfigDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SsoConfigUpdateCredentials = os.postV1SsoConfigUpdateCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SsoConfigActivate = os.postV1SsoConfigActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SsoConfigValidateToken = os.postV1SsoConfigValidateToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ScimConfigGet = os.postV1ScimConfigGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ScimConfigEnable = os.postV1ScimConfigEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ScimConfigRotateToken = os.postV1ScimConfigRotateToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ScimConfigDisable = os.postV1ScimConfigDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AuditLogsList = os.postV1AuditLogsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ServiceAccountsToken = os.postV1ServiceAccountsToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DomainVerificationsCreate = os.postV1DomainVerificationsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DomainVerificationsList = os.postV1DomainVerificationsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DomainVerificationsDelete = os.postV1DomainVerificationsDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DomainVerificationsReset = os.postV1DomainVerificationsReset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AirbyteReleasesCreate = os.postV1AirbyteReleasesCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PrivateLinkCreate = os.postV1PrivateLinkCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PrivateLinkList = os.postV1PrivateLinkList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PrivateLinkDelete = os.postV1PrivateLinkDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PrivateLinkGet = os.postV1PrivateLinkGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PrivateLinkUpdate = os.postV1PrivateLinkUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PrivateLinkListByStatus = os.postV1PrivateLinkListByStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1OrganizationsOrganizationIdToolCallsUsage =
  os.getV1OrganizationsOrganizationIdToolCallsUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
