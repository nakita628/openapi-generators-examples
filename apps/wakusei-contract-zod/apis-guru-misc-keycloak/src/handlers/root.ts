import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get = os.get.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post = os.post.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdName = os.getIdName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealm = os.getRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealm = os.putRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealm = os.deleteRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAdminEvents = os.getRealmAdminEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmAdminEvents = os.deleteRealmAdminEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmAttackDetectionBruteForceUsers =
  os.deleteRealmAttackDetectionBruteForceUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAttackDetectionBruteForceUsersUserId =
  os.getRealmAttackDetectionBruteForceUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmAttackDetectionBruteForceUsersUserId =
  os.deleteRealmAttackDetectionBruteForceUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAuthenticationAuthenticatorProviders =
  os.getRealmAuthenticationAuthenticatorProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAuthenticationClientAuthenticatorProviders =
  os.getRealmAuthenticationClientAuthenticatorProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAuthenticationConfigDescriptionProviderId =
  os.getRealmAuthenticationConfigDescriptionProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAuthenticationConfigId = os.getRealmAuthenticationConfigId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRealmAuthenticationConfigId = os.putRealmAuthenticationConfigId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmAuthenticationConfigId = os.deleteRealmAuthenticationConfigId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmAuthenticationExecutions = os.postRealmAuthenticationExecutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmAuthenticationExecutionsExecutionId =
  os.getRealmAuthenticationExecutionsExecutionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmAuthenticationExecutionsExecutionId =
  os.deleteRealmAuthenticationExecutionsExecutionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmAuthenticationExecutionsExecutionIdConfig =
  os.postRealmAuthenticationExecutionsExecutionIdConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmAuthenticationExecutionsExecutionIdLowerPriority =
  os.postRealmAuthenticationExecutionsExecutionIdLowerPriority.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmAuthenticationExecutionsExecutionIdRaisePriority =
  os.postRealmAuthenticationExecutionsExecutionIdRaisePriority.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAuthenticationFlows = os.getRealmAuthenticationFlows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmAuthenticationFlows = os.postRealmAuthenticationFlows.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmAuthenticationFlowsFlowAliasCopy =
  os.postRealmAuthenticationFlowsFlowAliasCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAuthenticationFlowsFlowAliasExecutions =
  os.getRealmAuthenticationFlowsFlowAliasExecutions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmAuthenticationFlowsFlowAliasExecutions =
  os.putRealmAuthenticationFlowsFlowAliasExecutions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmAuthenticationFlowsFlowAliasExecutionsExecution =
  os.postRealmAuthenticationFlowsFlowAliasExecutionsExecution.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmAuthenticationFlowsFlowAliasExecutionsFlow =
  os.postRealmAuthenticationFlowsFlowAliasExecutionsFlow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAuthenticationFlowsId = os.getRealmAuthenticationFlowsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRealmAuthenticationFlowsId = os.putRealmAuthenticationFlowsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmAuthenticationFlowsId = os.deleteRealmAuthenticationFlowsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmAuthenticationFormActionProviders =
  os.getRealmAuthenticationFormActionProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAuthenticationFormProviders = os.getRealmAuthenticationFormProviders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmAuthenticationPerClientConfigDescription =
  os.getRealmAuthenticationPerClientConfigDescription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmAuthenticationRegisterRequiredAction =
  os.postRealmAuthenticationRegisterRequiredAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAuthenticationRequiredActions =
  os.getRealmAuthenticationRequiredActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAuthenticationRequiredActionsAlias =
  os.getRealmAuthenticationRequiredActionsAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmAuthenticationRequiredActionsAlias =
  os.putRealmAuthenticationRequiredActionsAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmAuthenticationRequiredActionsAlias =
  os.deleteRealmAuthenticationRequiredActionsAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmAuthenticationRequiredActionsAliasLowerPriority =
  os.postRealmAuthenticationRequiredActionsAliasLowerPriority.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmAuthenticationRequiredActionsAliasRaisePriority =
  os.postRealmAuthenticationRequiredActionsAliasRaisePriority.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmAuthenticationUnregisteredRequiredActions =
  os.getRealmAuthenticationUnregisteredRequiredActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClearKeysCache = os.postRealmClearKeysCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClearRealmCache = os.postRealmClearRealmCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClearUserCache = os.postRealmClearUserCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientDescriptionConverter = os.postRealmClientDescriptionConverter.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientRegistrationPolicyProviders =
  os.getRealmClientRegistrationPolicyProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientScopes = os.getRealmClientScopes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientScopes = os.postRealmClientScopes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientScopesId1ProtocolMappersModelsId2 =
  os.getRealmClientScopesId1ProtocolMappersModelsId2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmClientScopesId1ProtocolMappersModelsId2 =
  os.putRealmClientScopesId1ProtocolMappersModelsId2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmClientScopesId1ProtocolMappersModelsId2 =
  os.deleteRealmClientScopesId1ProtocolMappersModelsId2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientScopesId = os.getRealmClientScopesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmClientScopesId = os.putRealmClientScopesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmClientScopesId = os.deleteRealmClientScopesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmClientScopesIdProtocolMappersAddModels =
  os.postRealmClientScopesIdProtocolMappersAddModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientScopesIdProtocolMappersModels =
  os.getRealmClientScopesIdProtocolMappersModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientScopesIdProtocolMappersModels =
  os.postRealmClientScopesIdProtocolMappersModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientScopesIdProtocolMappersProtocolProtocol =
  os.getRealmClientScopesIdProtocolMappersProtocolProtocol.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientScopesIdScopeMappings = os.getRealmClientScopesIdScopeMappings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientScopesIdScopeMappingsClientsClient =
  os.getRealmClientScopesIdScopeMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientScopesIdScopeMappingsClientsClient =
  os.postRealmClientScopesIdScopeMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmClientScopesIdScopeMappingsClientsClient =
  os.deleteRealmClientScopesIdScopeMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientScopesIdScopeMappingsClientsClientAvailable =
  os.getRealmClientScopesIdScopeMappingsClientsClientAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientScopesIdScopeMappingsClientsClientComposite =
  os.getRealmClientScopesIdScopeMappingsClientsClientComposite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientScopesIdScopeMappingsRealm =
  os.getRealmClientScopesIdScopeMappingsRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientScopesIdScopeMappingsRealm =
  os.postRealmClientScopesIdScopeMappingsRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmClientScopesIdScopeMappingsRealm =
  os.deleteRealmClientScopesIdScopeMappingsRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientScopesIdScopeMappingsRealmAvailable =
  os.getRealmClientScopesIdScopeMappingsRealmAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientScopesIdScopeMappingsRealmComposite =
  os.getRealmClientScopesIdScopeMappingsRealmComposite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientSessionStats = os.getRealmClientSessionStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClients = os.getRealmClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClients = os.postRealmClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsInitialAccess = os.getRealmClientsInitialAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmClientsInitialAccess = os.postRealmClientsInitialAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmClientsInitialAccessId = os.deleteRealmClientsInitialAccessId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsId1ProtocolMappersModelsId2 =
  os.getRealmClientsId1ProtocolMappersModelsId2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmClientsId1ProtocolMappersModelsId2 =
  os.putRealmClientsId1ProtocolMappersModelsId2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmClientsId1ProtocolMappersModelsId2 =
  os.deleteRealmClientsId1ProtocolMappersModelsId2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsId = os.getRealmClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmClientsId = os.putRealmClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmClientsId = os.deleteRealmClientsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdCertificatesAttr = os.getRealmClientsIdCertificatesAttr.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmClientsIdCertificatesAttrDownload =
  os.postRealmClientsIdCertificatesAttrDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientsIdCertificatesAttrGenerate =
  os.postRealmClientsIdCertificatesAttrGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientsIdCertificatesAttrGenerateAndDownload =
  os.postRealmClientsIdCertificatesAttrGenerateAndDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientsIdCertificatesAttrUpload =
  os.postRealmClientsIdCertificatesAttrUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientsIdCertificatesAttrUploadCertificate =
  os.postRealmClientsIdCertificatesAttrUploadCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdClientSecret = os.getRealmClientsIdClientSecret.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmClientsIdClientSecret = os.postRealmClientsIdClientSecret.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsIdDefaultClientScopes = os.getRealmClientsIdDefaultClientScopes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRealmClientsIdDefaultClientScopesClientScopeId =
  os.putRealmClientsIdDefaultClientScopesClientScopeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmClientsIdDefaultClientScopesClientScopeId =
  os.deleteRealmClientsIdDefaultClientScopesClientScopeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdEvaluateScopesGenerateExampleAccessToken =
  os.getRealmClientsIdEvaluateScopesGenerateExampleAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdEvaluateScopesProtocolMappers =
  os.getRealmClientsIdEvaluateScopesProtocolMappers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGranted =
  os.getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdGranted.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGranted =
  os.getRealmClientsIdEvaluateScopesScopeMappingsRoleContainerIdNotGranted.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getRealmClientsIdInstallationProvidersProviderId =
  os.getRealmClientsIdInstallationProvidersProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdManagementPermissions =
  os.getRealmClientsIdManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmClientsIdManagementPermissions =
  os.putRealmClientsIdManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientsIdNodes = os.postRealmClientsIdNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmClientsIdNodesNode = os.deleteRealmClientsIdNodesNode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsIdOfflineSessionCount = os.getRealmClientsIdOfflineSessionCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsIdOfflineSessions = os.getRealmClientsIdOfflineSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsIdOptionalClientScopes =
  os.getRealmClientsIdOptionalClientScopes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmClientsIdOptionalClientScopesClientScopeId =
  os.putRealmClientsIdOptionalClientScopesClientScopeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmClientsIdOptionalClientScopesClientScopeId =
  os.deleteRealmClientsIdOptionalClientScopesClientScopeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientsIdProtocolMappersAddModels =
  os.postRealmClientsIdProtocolMappersAddModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdProtocolMappersModels =
  os.getRealmClientsIdProtocolMappersModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientsIdProtocolMappersModels =
  os.postRealmClientsIdProtocolMappersModels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdProtocolMappersProtocolProtocol =
  os.getRealmClientsIdProtocolMappersProtocolProtocol.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientsIdPushRevocation = os.postRealmClientsIdPushRevocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmClientsIdRegistrationAccessToken =
  os.postRealmClientsIdRegistrationAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdRoles = os.getRealmClientsIdRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientsIdRoles = os.postRealmClientsIdRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdRolesRoleName = os.getRealmClientsIdRolesRoleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRealmClientsIdRolesRoleName = os.putRealmClientsIdRolesRoleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmClientsIdRolesRoleName = os.deleteRealmClientsIdRolesRoleName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsIdRolesRoleNameComposites =
  os.getRealmClientsIdRolesRoleNameComposites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientsIdRolesRoleNameComposites =
  os.postRealmClientsIdRolesRoleNameComposites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmClientsIdRolesRoleNameComposites =
  os.deleteRealmClientsIdRolesRoleNameComposites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdRolesRoleNameCompositesClientsClient =
  os.getRealmClientsIdRolesRoleNameCompositesClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdRolesRoleNameCompositesRealm =
  os.getRealmClientsIdRolesRoleNameCompositesRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdRolesRoleNameGroups = os.getRealmClientsIdRolesRoleNameGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsIdRolesRoleNameManagementPermissions =
  os.getRealmClientsIdRolesRoleNameManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmClientsIdRolesRoleNameManagementPermissions =
  os.putRealmClientsIdRolesRoleNameManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdRolesRoleNameUsers = os.getRealmClientsIdRolesRoleNameUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsIdScopeMappings = os.getRealmClientsIdScopeMappings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsIdScopeMappingsClientsClient =
  os.getRealmClientsIdScopeMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmClientsIdScopeMappingsClientsClient =
  os.postRealmClientsIdScopeMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmClientsIdScopeMappingsClientsClient =
  os.deleteRealmClientsIdScopeMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdScopeMappingsClientsClientAvailable =
  os.getRealmClientsIdScopeMappingsClientsClientAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdScopeMappingsClientsClientComposite =
  os.getRealmClientsIdScopeMappingsClientsClientComposite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdScopeMappingsRealm = os.getRealmClientsIdScopeMappingsRealm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmClientsIdScopeMappingsRealm = os.postRealmClientsIdScopeMappingsRealm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmClientsIdScopeMappingsRealm =
  os.deleteRealmClientsIdScopeMappingsRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdScopeMappingsRealmAvailable =
  os.getRealmClientsIdScopeMappingsRealmAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdScopeMappingsRealmComposite =
  os.getRealmClientsIdScopeMappingsRealmComposite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmClientsIdServiceAccountUser = os.getRealmClientsIdServiceAccountUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsIdSessionCount = os.getRealmClientsIdSessionCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsIdTestNodesAvailable = os.getRealmClientsIdTestNodesAvailable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmClientsIdUserSessions = os.getRealmClientsIdUserSessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmComponents = os.getRealmComponents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmComponents = os.postRealmComponents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmComponentsId = os.getRealmComponentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmComponentsId = os.putRealmComponentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmComponentsId = os.deleteRealmComponentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmComponentsIdSubComponentTypes =
  os.getRealmComponentsIdSubComponentTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmCredentialRegistrators = os.getRealmCredentialRegistrators.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmDefaultDefaultClientScopes = os.getRealmDefaultDefaultClientScopes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRealmDefaultDefaultClientScopesClientScopeId =
  os.putRealmDefaultDefaultClientScopesClientScopeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmDefaultDefaultClientScopesClientScopeId =
  os.deleteRealmDefaultDefaultClientScopesClientScopeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmDefaultGroups = os.getRealmDefaultGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmDefaultGroupsGroupId = os.putRealmDefaultGroupsGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmDefaultGroupsGroupId = os.deleteRealmDefaultGroupsGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmDefaultOptionalClientScopes = os.getRealmDefaultOptionalClientScopes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRealmDefaultOptionalClientScopesClientScopeId =
  os.putRealmDefaultOptionalClientScopesClientScopeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmDefaultOptionalClientScopesClientScopeId =
  os.deleteRealmDefaultOptionalClientScopesClientScopeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmEvents = os.getRealmEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmEvents = os.deleteRealmEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmEventsConfig = os.getRealmEventsConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmEventsConfig = os.putRealmEventsConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmGroupByPathPath = os.getRealmGroupByPathPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmGroups = os.getRealmGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmGroups = os.postRealmGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmGroupsCount = os.getRealmGroupsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmGroupsId = os.getRealmGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmGroupsId = os.putRealmGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmGroupsId = os.deleteRealmGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmGroupsIdChildren = os.postRealmGroupsIdChildren.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmGroupsIdManagementPermissions =
  os.getRealmGroupsIdManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmGroupsIdManagementPermissions =
  os.putRealmGroupsIdManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmGroupsIdMembers = os.getRealmGroupsIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmGroupsIdRoleMappings = os.getRealmGroupsIdRoleMappings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmGroupsIdRoleMappingsClientsClient =
  os.getRealmGroupsIdRoleMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmGroupsIdRoleMappingsClientsClient =
  os.postRealmGroupsIdRoleMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmGroupsIdRoleMappingsClientsClient =
  os.deleteRealmGroupsIdRoleMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmGroupsIdRoleMappingsClientsClientAvailable =
  os.getRealmGroupsIdRoleMappingsClientsClientAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmGroupsIdRoleMappingsClientsClientComposite =
  os.getRealmGroupsIdRoleMappingsClientsClientComposite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmGroupsIdRoleMappingsRealm = os.getRealmGroupsIdRoleMappingsRealm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmGroupsIdRoleMappingsRealm = os.postRealmGroupsIdRoleMappingsRealm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmGroupsIdRoleMappingsRealm = os.deleteRealmGroupsIdRoleMappingsRealm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmGroupsIdRoleMappingsRealmAvailable =
  os.getRealmGroupsIdRoleMappingsRealmAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmGroupsIdRoleMappingsRealmComposite =
  os.getRealmGroupsIdRoleMappingsRealmComposite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmIdentityProviderImportConfig =
  os.postRealmIdentityProviderImportConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmIdentityProviderInstances = os.getRealmIdentityProviderInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmIdentityProviderInstances = os.postRealmIdentityProviderInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmIdentityProviderInstancesAlias =
  os.getRealmIdentityProviderInstancesAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmIdentityProviderInstancesAlias =
  os.putRealmIdentityProviderInstancesAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmIdentityProviderInstancesAlias =
  os.deleteRealmIdentityProviderInstancesAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmIdentityProviderInstancesAliasExport =
  os.getRealmIdentityProviderInstancesAliasExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmIdentityProviderInstancesAliasManagementPermissions =
  os.getRealmIdentityProviderInstancesAliasManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmIdentityProviderInstancesAliasManagementPermissions =
  os.putRealmIdentityProviderInstancesAliasManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmIdentityProviderInstancesAliasMapperTypes =
  os.getRealmIdentityProviderInstancesAliasMapperTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmIdentityProviderInstancesAliasMappers =
  os.getRealmIdentityProviderInstancesAliasMappers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmIdentityProviderInstancesAliasMappers =
  os.postRealmIdentityProviderInstancesAliasMappers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmIdentityProviderInstancesAliasMappersId =
  os.getRealmIdentityProviderInstancesAliasMappersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmIdentityProviderInstancesAliasMappersId =
  os.putRealmIdentityProviderInstancesAliasMappersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmIdentityProviderInstancesAliasMappersId =
  os.deleteRealmIdentityProviderInstancesAliasMappersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmIdentityProviderProvidersProviderId =
  os.getRealmIdentityProviderProvidersProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmKeys = os.getRealmKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmLogoutAll = os.postRealmLogoutAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmPartialExport = os.postRealmPartialExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmPartialImport = os.postRealmPartialImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmPushRevocation = os.postRealmPushRevocation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmRoles = os.getRealmRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmRoles = os.postRealmRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmRolesByIdRoleId = os.getRealmRolesByIdRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmRolesByIdRoleId = os.putRealmRolesByIdRoleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmRolesByIdRoleId = os.deleteRealmRolesByIdRoleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmRolesByIdRoleIdComposites = os.getRealmRolesByIdRoleIdComposites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmRolesByIdRoleIdComposites = os.postRealmRolesByIdRoleIdComposites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmRolesByIdRoleIdComposites = os.deleteRealmRolesByIdRoleIdComposites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmRolesByIdRoleIdCompositesClientsClient =
  os.getRealmRolesByIdRoleIdCompositesClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmRolesByIdRoleIdCompositesRealm =
  os.getRealmRolesByIdRoleIdCompositesRealm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmRolesByIdRoleIdManagementPermissions =
  os.getRealmRolesByIdRoleIdManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmRolesByIdRoleIdManagementPermissions =
  os.putRealmRolesByIdRoleIdManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmRolesRoleName = os.getRealmRolesRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmRolesRoleName = os.putRealmRolesRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmRolesRoleName = os.deleteRealmRolesRoleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmRolesRoleNameComposites = os.getRealmRolesRoleNameComposites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmRolesRoleNameComposites = os.postRealmRolesRoleNameComposites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmRolesRoleNameComposites = os.deleteRealmRolesRoleNameComposites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmRolesRoleNameCompositesClientsClient =
  os.getRealmRolesRoleNameCompositesClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmRolesRoleNameCompositesRealm = os.getRealmRolesRoleNameCompositesRealm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmRolesRoleNameGroups = os.getRealmRolesRoleNameGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmRolesRoleNameManagementPermissions =
  os.getRealmRolesRoleNameManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmRolesRoleNameManagementPermissions =
  os.putRealmRolesRoleNameManagementPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmRolesRoleNameUsers = os.getRealmRolesRoleNameUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmSessionsSession = os.deleteRealmSessionsSession.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmTestLDAPConnection = os.postRealmTestLDAPConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmTestSMTPConnection = os.postRealmTestSMTPConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmUserStorageIdName = os.getRealmUserStorageIdName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmUserStorageIdRemoveImportedUsers =
  os.postRealmUserStorageIdRemoveImportedUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmUserStorageIdSync = os.postRealmUserStorageIdSync.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmUserStorageIdUnlinkUsers = os.postRealmUserStorageIdUnlinkUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmUserStorageParentIdMappersIdSync =
  os.postRealmUserStorageParentIdMappersIdSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsers = os.getRealmUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmUsers = os.postRealmUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsersManagementPermissions = os.getRealmUsersManagementPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRealmUsersManagementPermissions = os.putRealmUsersManagementPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmUsersCount = os.getRealmUsersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsersId = os.getRealmUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmUsersId = os.putRealmUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmUsersId = os.deleteRealmUsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsersIdConfiguredUserStorageCredentialTypes =
  os.getRealmUsersIdConfiguredUserStorageCredentialTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsersIdConsents = os.getRealmUsersIdConsents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmUsersIdConsentsClient = os.deleteRealmUsersIdConsentsClient.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmUsersIdCredentials = os.getRealmUsersIdCredentials.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmUsersIdCredentialsCredentialId =
  os.deleteRealmUsersIdCredentialsCredentialId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId =
  os.postRealmUsersIdCredentialsCredentialIdMoveAfterNewPreviousCredentialId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postRealmUsersIdCredentialsCredentialIdMoveToFirst =
  os.postRealmUsersIdCredentialsCredentialIdMoveToFirst.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmUsersIdCredentialsCredentialIdUserLabel =
  os.putRealmUsersIdCredentialsCredentialIdUserLabel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmUsersIdDisableCredentialTypes =
  os.putRealmUsersIdDisableCredentialTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmUsersIdExecuteActionsEmail = os.putRealmUsersIdExecuteActionsEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmUsersIdFederatedIdentity = os.getRealmUsersIdFederatedIdentity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmUsersIdFederatedIdentityProvider =
  os.postRealmUsersIdFederatedIdentityProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmUsersIdFederatedIdentityProvider =
  os.deleteRealmUsersIdFederatedIdentityProvider.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsersIdGroups = os.getRealmUsersIdGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsersIdGroupsCount = os.getRealmUsersIdGroupsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRealmUsersIdGroupsGroupId = os.putRealmUsersIdGroupsGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmUsersIdGroupsGroupId = os.deleteRealmUsersIdGroupsGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmUsersIdImpersonation = os.postRealmUsersIdImpersonation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmUsersIdLogout = os.postRealmUsersIdLogout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsersIdOfflineSessionsClientId =
  os.getRealmUsersIdOfflineSessionsClientId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmUsersIdResetPassword = os.putRealmUsersIdResetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmUsersIdRoleMappings = os.getRealmUsersIdRoleMappings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmUsersIdRoleMappingsClientsClient =
  os.getRealmUsersIdRoleMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealmUsersIdRoleMappingsClientsClient =
  os.postRealmUsersIdRoleMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRealmUsersIdRoleMappingsClientsClient =
  os.deleteRealmUsersIdRoleMappingsClientsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsersIdRoleMappingsClientsClientAvailable =
  os.getRealmUsersIdRoleMappingsClientsClientAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsersIdRoleMappingsClientsClientComposite =
  os.getRealmUsersIdRoleMappingsClientsClientComposite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsersIdRoleMappingsRealm = os.getRealmUsersIdRoleMappingsRealm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRealmUsersIdRoleMappingsRealm = os.postRealmUsersIdRoleMappingsRealm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRealmUsersIdRoleMappingsRealm = os.deleteRealmUsersIdRoleMappingsRealm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmUsersIdRoleMappingsRealmAvailable =
  os.getRealmUsersIdRoleMappingsRealmAvailable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRealmUsersIdRoleMappingsRealmComposite =
  os.getRealmUsersIdRoleMappingsRealmComposite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRealmUsersIdSendVerifyEmail = os.putRealmUsersIdSendVerifyEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRealmUsersIdSessions = os.getRealmUsersIdSessions.handler(async ({ input }) => { throw new Error('Not implemented') })
