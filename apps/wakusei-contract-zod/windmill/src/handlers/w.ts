import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWWorkspaceAuditGetId = os.getWWorkspaceAuditGetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAuditList = os.getWWorkspaceAuditList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceTrashList = os.getWWorkspaceTrashList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceTrashGetId = os.getWWorkspaceTrashGetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceTrashRestoreId = os.postWWorkspaceTrashRestoreId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceTrashDeleteId = os.deleteWWorkspaceTrashDeleteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceTrashEmpty = os.postWWorkspaceTrashEmpty.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceUsersGetUsername = os.getWWorkspaceUsersGetUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceUsersUpdateUsername = os.postWWorkspaceUsersUpdateUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceUsersIsOwnerPath = os.getWWorkspaceUsersIsOwnerPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceUsersDeleteUsername = os.deleteWWorkspaceUsersDeleteUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceUsersOffboardPreviewUsername =
  os.getWWorkspaceUsersOffboardPreviewUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceUsersOffboardUsername = os.postWWorkspaceUsersOffboardUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceUsersConvertToGroupUsername =
  os.postWWorkspaceUsersConvertToGroupUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGetAsSuperadmin =
  os.getWWorkspaceWorkspacesGetAsSuperadmin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesCreateWorkspaceForkBranch =
  os.postWWorkspaceWorkspacesCreateWorkspaceForkBranch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesCreateFork = os.postWWorkspaceWorkspacesCreateFork.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesForkCreationStatusCreationId =
  os.getWWorkspaceWorkspacesForkCreationStatusCreationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesAttachDevWorkspace =
  os.postWWorkspaceWorkspacesAttachDevWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesDetachDevWorkspace =
  os.postWWorkspaceWorkspacesDetachDevWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGetDevWorkspace =
  os.getWWorkspaceWorkspacesGetDevWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceUsersWhoami = os.getWWorkspaceUsersWhoami.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceGithubAppToken = os.postWWorkspaceGithubAppToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceGithubAppRepoArchivePath =
  os.getWWorkspaceGithubAppRepoArchivePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceGithubAppInstallFromWorkspace =
  os.postWWorkspaceGithubAppInstallFromWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceGithubAppInstallationInstallationId =
  os.deleteWWorkspaceGithubAppInstallationInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceGithubAppExportInstallationId =
  os.getWWorkspaceGithubAppExportInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceGithubAppImport = os.postWWorkspaceGithubAppImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGitSyncGitlabProjects = os.postWWorkspaceGitSyncGitlabProjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceGitSyncCredentialOrigin = os.getWWorkspaceGitSyncCredentialOrigin.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGitSyncCredential = os.postWWorkspaceGitSyncCredential.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGithubAppGhesInstallationCallback =
  os.postWWorkspaceGithubAppGhesInstallationCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesInviteUser = os.postWWorkspaceWorkspacesInviteUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesAddUser = os.postWWorkspaceWorkspacesAddUser.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesCreateServiceAccount =
  os.postWWorkspaceWorkspacesCreateServiceAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceUsersImpersonateServiceAccount =
  os.postWWorkspaceUsersImpersonateServiceAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceUsersExitImpersonation = os.postWWorkspaceUsersExitImpersonation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesDeleteInvite = os.postWWorkspaceWorkspacesDeleteInvite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesArchive = os.postWWorkspaceWorkspacesArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesLeave = os.postWWorkspaceWorkspacesLeave.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesGetWorkspaceName =
  os.getWWorkspaceWorkspacesGetWorkspaceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesChangeWorkspaceName =
  os.postWWorkspaceWorkspacesChangeWorkspaceName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesChangeWorkspaceId =
  os.postWWorkspaceWorkspacesChangeWorkspaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesChangeWorkspaceColor =
  os.postWWorkspaceWorkspacesChangeWorkspaceColor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceUsersWhoisUsername = os.getWWorkspaceUsersWhoisUsername.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesOperatorSettings =
  os.postWWorkspaceWorkspacesOperatorSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesRoles = os.getWWorkspaceWorkspacesRoles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesRoleOverrides =
  os.postWWorkspaceWorkspacesRoleOverrides.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesCompareTargetWorkspaceId =
  os.getWWorkspaceWorkspacesCompareTargetWorkspaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesSeedFullDiffTargetWorkspaceId =
  os.postWWorkspaceWorkspacesSeedFullDiffTargetWorkspaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesResetDiffTallyForkWorkspaceId =
  os.postWWorkspaceWorkspacesResetDiffTallyForkWorkspaceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesListPendingInvites =
  os.getWWorkspaceWorkspacesListPendingInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGetPublicSettings =
  os.getWWorkspaceWorkspacesGetPublicSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGetSettings = os.getWWorkspaceWorkspacesGetSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesGetDeployTo = os.getWWorkspaceWorkspacesGetDeployTo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceRemoteDeployTarget = os.getWWorkspaceRemoteDeployTarget.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceRemoteDeployTarget = os.postWWorkspaceRemoteDeployTarget.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceRemoteDeployConnect = os.postWWorkspaceRemoteDeployConnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceRemoteDeployDisconnect = os.postWWorkspaceRemoteDeployDisconnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesIsPremium = os.getWWorkspaceWorkspacesIsPremium.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesBillableSeats = os.getWWorkspaceWorkspacesBillableSeats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesPremiumInfo = os.getWWorkspaceWorkspacesPremiumInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesThresholdAlert =
  os.getWWorkspaceWorkspacesThresholdAlert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesThresholdAlert =
  os.postWWorkspaceWorkspacesThresholdAlert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesRebuildDependencyMap =
  os.postWWorkspaceWorkspacesRebuildDependencyMap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGetDependentsImportedPath =
  os.getWWorkspaceWorkspacesGetDependentsImportedPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGetImportsImporterPath =
  os.getWWorkspaceWorkspacesGetImportsImporterPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesGetDependentsAmounts =
  os.postWWorkspaceWorkspacesGetDependentsAmounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGetDependencyMap =
  os.getWWorkspaceWorkspacesGetDependencyMap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditSlackCommand =
  os.postWWorkspaceWorkspacesEditSlackCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesSlackOauthConfig =
  os.getWWorkspaceWorkspacesSlackOauthConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesSlackOauthConfig =
  os.postWWorkspaceWorkspacesSlackOauthConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceWorkspacesSlackOauthConfig =
  os.deleteWWorkspaceWorkspacesSlackOauthConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesSlackSigningSecret =
  os.postWWorkspaceWorkspacesSlackSigningSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditTeamsCommand =
  os.postWWorkspaceWorkspacesEditTeamsCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesAvailableTeamsIds =
  os.getWWorkspaceWorkspacesAvailableTeamsIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesAvailableTeamsChannels =
  os.getWWorkspaceWorkspacesAvailableTeamsChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesConnectTeams = os.postWWorkspaceWorkspacesConnectTeams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesConnectSlack = os.postWWorkspaceWorkspacesConnectSlack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesRunSlackMessageTestJob =
  os.postWWorkspaceWorkspacesRunSlackMessageTestJob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesRunTeamsMessageTestJob =
  os.postWWorkspaceWorkspacesRunTeamsMessageTestJob.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditAutoInvite =
  os.postWWorkspaceWorkspacesEditAutoInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditInstanceGroups =
  os.postWWorkspaceWorkspacesEditInstanceGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditWebhook = os.postWWorkspaceWorkspacesEditWebhook.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesEditCopilotConfig =
  os.postWWorkspaceWorkspacesEditCopilotConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesSettingsDocument =
  os.getWWorkspaceWorkspacesSettingsDocument.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesSettingsDocument =
  os.postWWorkspaceWorkspacesSettingsDocument.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGetCopilotSettingsState =
  os.getWWorkspaceWorkspacesGetCopilotSettingsState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGetCopilotInfo =
  os.getWWorkspaceWorkspacesGetCopilotInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditErrorHandler =
  os.postWWorkspaceWorkspacesEditErrorHandler.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditVariableExpirationHandler =
  os.postWWorkspaceWorkspacesEditVariableExpirationHandler.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditSuccessHandler =
  os.postWWorkspaceWorkspacesEditSuccessHandler.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditLargeFileStorageConfig =
  os.postWWorkspaceWorkspacesEditLargeFileStorageConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditDbtWarehouses =
  os.postWWorkspaceWorkspacesEditDbtWarehouses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceDbtRunProgress = os.postWWorkspaceDbtRunProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceDbtWarehouseName = os.getWWorkspaceDbtWarehouseName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceDbtWarehouseExistsName = os.getWWorkspaceDbtWarehouseExistsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesListDucklakes = os.getWWorkspaceWorkspacesListDucklakes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceDataMetricsList = os.getWWorkspaceDataMetricsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesListDatatables =
  os.getWWorkspaceWorkspacesListDatatables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesDatatablePermissionsDatatableName =
  os.getWWorkspaceWorkspacesDatatablePermissionsDatatableName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesDatatablePermissionsDatatableName =
  os.postWWorkspaceWorkspacesDatatablePermissionsDatatableName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesDatatableAclDatatableName =
  os.getWWorkspaceWorkspacesDatatableAclDatatableName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesDatatableAclDatatableNamePlan =
  os.postWWorkspaceWorkspacesDatatableAclDatatableNamePlan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesDatatableAclDatatableNameApply =
  os.postWWorkspaceWorkspacesDatatableAclDatatableNameApply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesDatatableUsableRolesDatatableName =
  os.getWWorkspaceWorkspacesDatatableUsableRolesDatatableName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesListDatatableSchemas =
  os.getWWorkspaceWorkspacesListDatatableSchemas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesTestDatatableConnectionDatatableName =
  os.getWWorkspaceWorkspacesTestDatatableConnectionDatatableName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesListDatatableTables =
  os.getWWorkspaceWorkspacesListDatatableTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGetDatatableTableSchema =
  os.getWWorkspaceWorkspacesGetDatatableTableSchema.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditDucklakeConfig =
  os.postWWorkspaceWorkspacesEditDucklakeConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditDatatableConfig =
  os.postWWorkspaceWorkspacesEditDatatableConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesRunDatatableMigrationsDatatableName =
  os.postWWorkspaceWorkspacesRunDatatableMigrationsDatatableName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesRollbackDatatableMigrationsDatatableName =
  os.postWWorkspaceWorkspacesRollbackDatatableMigrationsDatatableName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getWWorkspaceWorkspacesListDatatableMigrations =
  os.getWWorkspaceWorkspacesListDatatableMigrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableName =
  os.getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEnableDatatableMigrationsDatatableName =
  os.postWWorkspaceWorkspacesEnableDatatableMigrationsDatatableName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableName =
  os.postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postWWorkspaceWorkspacesCreateDatatableMigrationDatatableName =
  os.postWWorkspaceWorkspacesCreateDatatableMigrationDatatableName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceWorkspacesDeleteDatatableMigrationDatatableNameTimestamp =
  os.deleteWWorkspaceWorkspacesDeleteDatatableMigrationDatatableNameTimestamp.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postWWorkspaceWorkspacesUpsertDatatableMigrationDatatableName =
  os.postWWorkspaceWorkspacesUpsertDatatableMigrationDatatableName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesGenerateInitialDatatableMigrationDatatableName =
  os.postWWorkspaceWorkspacesGenerateInitialDatatableMigrationDatatableName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postWWorkspaceWorkspacesCreatePgDatabase =
  os.postWWorkspaceWorkspacesCreatePgDatabase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesDropForkedDatatableDatabases =
  os.postWWorkspaceWorkspacesDropForkedDatatableDatabases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesDropForkedDucklakeNamespaces =
  os.postWWorkspaceWorkspacesDropForkedDucklakeNamespaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesImportPgDatabase =
  os.postWWorkspaceWorkspacesImportPgDatabase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesExportPgSchema =
  os.postWWorkspaceWorkspacesExportPgSchema.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesGetDatatableFullSchema =
  os.postWWorkspaceWorkspacesGetDatatableFullSchema.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGitSyncEnabled =
  os.getWWorkspaceWorkspacesGitSyncEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGitSyncDeployMode =
  os.getWWorkspaceWorkspacesGitSyncDeployMode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditGitSyncConfig =
  os.postWWorkspaceWorkspacesEditGitSyncConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditGitSyncRepository =
  os.postWWorkspaceWorkspacesEditGitSyncRepository.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceWorkspacesDeleteGitSyncRepository =
  os.deleteWWorkspaceWorkspacesDeleteGitSyncRepository.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditDeployUiConfig =
  os.postWWorkspaceWorkspacesEditDeployUiConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditDefaultApp =
  os.postWWorkspaceWorkspacesEditDefaultApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditAddAdminsAndDevelopersToForks =
  os.postWWorkspaceWorkspacesEditAddAdminsAndDevelopersToForks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesEditGuestJwtKey =
  os.postWWorkspaceWorkspacesEditGuestJwtKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesGuestUsage = os.getWWorkspaceWorkspacesGuestUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesDefaultScripts =
  os.getWWorkspaceWorkspacesDefaultScripts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesDefaultScripts =
  os.postWWorkspaceWorkspacesDefaultScripts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesSetEnvironmentVariable =
  os.postWWorkspaceWorkspacesSetEnvironmentVariable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesEncryptionKey = os.getWWorkspaceWorkspacesEncryptionKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesEncryptionKey =
  os.postWWorkspaceWorkspacesEncryptionKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesDefaultApp = os.getWWorkspaceWorkspacesDefaultApp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesUsage = os.getWWorkspaceWorkspacesUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesUsedTriggers = os.getWWorkspaceWorkspacesUsedTriggers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceUsersList = os.getWWorkspaceUsersList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceUsersListAddable = os.getWWorkspaceUsersListAddable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceUsersListUsage = os.getWWorkspaceUsersListUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceUsersListUsernames = os.getWWorkspaceUsersListUsernames.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceUsersUsernameToEmailUsername =
  os.getWWorkspaceUsersUsernameToEmailUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceOidcTokenAudience = os.postWWorkspaceOidcTokenAudience.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceVariablesCreate = os.postWWorkspaceVariablesCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceVariablesEncrypt = os.postWWorkspaceVariablesEncrypt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceVariablesExternalSecretPrefixes =
  os.getWWorkspaceVariablesExternalSecretPrefixes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceVariablesDeletePath = os.deleteWWorkspaceVariablesDeletePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceVariablesDeleteBulk = os.deleteWWorkspaceVariablesDeleteBulk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceVariablesUpdatePath = os.postWWorkspaceVariablesUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceVariablesGetPath = os.getWWorkspaceVariablesGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceVariablesGetValuePath = os.getWWorkspaceVariablesGetValuePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceVariablesExistsPath = os.getWWorkspaceVariablesExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceVariablesList = os.getWWorkspaceVariablesList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceVariablesListContextual = os.getWWorkspaceVariablesListContextual.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWorkspacesGetSecondaryStorageNames =
  os.getWWorkspaceWorkspacesGetSecondaryStorageNames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesCriticalAlerts =
  os.getWWorkspaceWorkspacesCriticalAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesCriticalAlertsIdAcknowledge =
  os.postWWorkspaceWorkspacesCriticalAlertsIdAcknowledge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAll =
  os.postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesCriticalAlertsMute =
  os.postWWorkspaceWorkspacesCriticalAlertsMute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesProtectionRules =
  os.getWWorkspaceWorkspacesProtectionRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesProtectionRules =
  os.postWWorkspaceWorkspacesProtectionRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesPasswordLoginMembers =
  os.getWWorkspaceWorkspacesPasswordLoginMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesProtectionRulesRuleName =
  os.postWWorkspaceWorkspacesProtectionRulesRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceWorkspacesProtectionRulesRuleName =
  os.deleteWWorkspaceWorkspacesProtectionRulesRuleName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceDeploymentRequestEligibleDeployers =
  os.getWWorkspaceDeploymentRequestEligibleDeployers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceDeploymentRequestOpen = os.getWWorkspaceDeploymentRequestOpen.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceDeploymentRequest = os.postWWorkspaceDeploymentRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceDeploymentRequestIdCancel =
  os.postWWorkspaceDeploymentRequestIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceDeploymentRequestIdCloseMerged =
  os.postWWorkspaceDeploymentRequestIdCloseMerged.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceDeploymentRequestIdComment =
  os.postWWorkspaceDeploymentRequestIdComment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesLogFeatureUsage =
  os.postWWorkspaceWorkspacesLogFeatureUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesCloudQuotas = os.getWWorkspaceWorkspacesCloudQuotas.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspacesPruneVersions =
  os.postWWorkspaceWorkspacesPruneVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesListWsSpecific =
  os.getWWorkspaceWorkspacesListWsSpecific.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspacesListWsSpecificVersions =
  os.getWWorkspaceWorkspacesListWsSpecificVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesSetWsSpecific =
  os.postWWorkspaceWorkspacesSetWsSpecific.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspacesPublicAppRateLimit =
  os.postWWorkspaceWorkspacesPublicAppRateLimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceOauthConnectSlackCallback =
  os.postWWorkspaceOauthConnectSlackCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceOauthCreateAccount = os.postWWorkspaceOauthCreateAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceOauthConnectClientCredentialsClient =
  os.postWWorkspaceOauthConnectClientCredentialsClient.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceOauthRefreshTokenId = os.postWWorkspaceOauthRefreshTokenId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceOauthDisconnectId = os.postWWorkspaceOauthDisconnectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceOauthDisconnectSlack = os.postWWorkspaceOauthDisconnectSlack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceOauthDisconnectTeams = os.postWWorkspaceOauthDisconnectTeams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceResourcesCreate = os.postWWorkspaceResourcesCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceResourcesDeletePath = os.deleteWWorkspaceResourcesDeletePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceResourcesDeleteBulk = os.deleteWWorkspaceResourcesDeleteBulk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceResourcesUpdatePath = os.postWWorkspaceResourcesUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceResourcesUpdateValuePath =
  os.postWWorkspaceResourcesUpdateValuePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceResourcesHistoryPPath = os.getWWorkspaceResourcesHistoryPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceResourcesHistoryPPath =
  os.deleteWWorkspaceResourcesHistoryPPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceResourcesHistoryVId = os.getWWorkspaceResourcesHistoryVId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceResourcesHistoryRestoreVId =
  os.postWWorkspaceResourcesHistoryRestoreVId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceResourcesGetPath = os.getWWorkspaceResourcesGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceResourcesGetValueInterpolatedPath =
  os.getWWorkspaceResourcesGetValueInterpolatedPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceResourcesGetValuePath = os.getWWorkspaceResourcesGetValuePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceResourcesGitCommitHashPath =
  os.getWWorkspaceResourcesGitCommitHashPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceResourcesExistsPath = os.getWWorkspaceResourcesExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceResourcesList = os.getWWorkspaceResourcesList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceResourcesListSearch = os.getWWorkspaceResourcesListSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceResourcesMcpToolsPath = os.postWWorkspaceResourcesMcpToolsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceResourcesMcpCallToolPath =
  os.postWWorkspaceResourcesMcpCallToolPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceResourcesListNamesName = os.getWWorkspaceResourcesListNamesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceResourcesTypeCreate = os.postWWorkspaceResourcesTypeCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceResourcesFileResourceTypeToFileExtMap =
  os.getWWorkspaceResourcesFileResourceTypeToFileExtMap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceResourcesTypeDeletePath =
  os.deleteWWorkspaceResourcesTypeDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceResourcesTypeUpdatePath =
  os.postWWorkspaceResourcesTypeUpdatePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceResourcesTypeGetPath = os.getWWorkspaceResourcesTypeGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceResourcesTypeExistsPath = os.getWWorkspaceResourcesTypeExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceResourcesTypeList = os.getWWorkspaceResourcesTypeList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceResourcesTypeListnames = os.getWWorkspaceResourcesTypeListnames.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceResourcesTypeResourceCounts =
  os.getWWorkspaceResourcesTypeResourceCounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceResourcesTypeHubInfo = os.getWWorkspaceResourcesTypeHubInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceResourcesTypeHubPickName =
  os.postWWorkspaceResourcesTypeHubPickName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNpmProxyConfig = os.getWWorkspaceNpmProxyConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceNpmProxyMetadataPackage = os.getWWorkspaceNpmProxyMetadataPackage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceNpmProxyResolvePackage = os.getWWorkspaceNpmProxyResolvePackage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceNpmProxyFiletreePackageVersion =
  os.getWWorkspaceNpmProxyFiletreePackageVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNpmProxyFilePackageVersionFilepath =
  os.getWWorkspaceNpmProxyFilePackageVersionFilepath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNpmProxyTarballPackageVersion =
  os.getWWorkspaceNpmProxyTarballPackageVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceEmbeddingsQueryResourceTypes =
  os.getWWorkspaceEmbeddingsQueryResourceTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceScriptsListSearch = os.getWWorkspaceScriptsListSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceScriptsList = os.getWWorkspaceScriptsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceScriptsListPaths = os.getWWorkspaceScriptsListPaths.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceDraftsList = os.getWWorkspaceDraftsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceDraftsGetKindPath = os.getWWorkspaceDraftsGetKindPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceDraftsGetOwnKindPath = os.getWWorkspaceDraftsGetOwnKindPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceDraftsUpdateKindPath = os.postWWorkspaceDraftsUpdateKindPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceDraftsDeleteForUserKindPath =
  os.postWWorkspaceDraftsDeleteForUserKindPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceDraftsMoveKindPath = os.postWWorkspaceDraftsMoveKindPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceDraftsTransfer = os.postWWorkspaceDraftsTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceDraftsMigrateLegacyKindPath =
  os.postWWorkspaceDraftsMigrateLegacyKindPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceScriptsCreate = os.postWWorkspaceScriptsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceScriptsUpdatePath = os.postWWorkspaceScriptsUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceScriptsToggleWorkspaceErrorHandlerPPath =
  os.postWWorkspaceScriptsToggleWorkspaceErrorHandlerPPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkersCustomTags = os.getWWorkspaceWorkersCustomTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceWorkspaceDependenciesCreate =
  os.postWWorkspaceWorkspaceDependenciesCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspaceDependenciesArchiveLanguage =
  os.postWWorkspaceWorkspaceDependenciesArchiveLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWorkspaceDependenciesDeleteLanguage =
  os.postWWorkspaceWorkspaceDependenciesDeleteLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspaceDependenciesList =
  os.getWWorkspaceWorkspaceDependenciesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWorkspaceDependenciesGetLatestLanguage =
  os.getWWorkspaceWorkspaceDependenciesGetLatestLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceScriptsArchivePPath = os.postWWorkspaceScriptsArchivePPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceScriptsArchiveHHash = os.postWWorkspaceScriptsArchiveHHash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceScriptsDeleteHHash = os.postWWorkspaceScriptsDeleteHHash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceScriptsDeletePPath = os.postWWorkspaceScriptsDeletePPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceScriptsDeleteBulk = os.deleteWWorkspaceScriptsDeleteBulk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceScriptsGetPPath = os.getWWorkspaceScriptsGetPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceScriptsGetTriggersCountPath =
  os.getWWorkspaceScriptsGetTriggersCountPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceScriptsListTokensPath = os.getWWorkspaceScriptsListTokensPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceScriptsHistoryPPath = os.getWWorkspaceScriptsHistoryPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceScriptsListPathsFromWorkspaceRunnablePath =
  os.getWWorkspaceScriptsListPathsFromWorkspaceRunnablePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceScriptsGetLatestVersionPath =
  os.getWWorkspaceScriptsGetLatestVersionPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceScriptsHistoryUpdateHHashPPath =
  os.postWWorkspaceScriptsHistoryUpdateHHashPPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceScriptsListDedicatedWithDeps =
  os.getWWorkspaceScriptsListDedicatedWithDeps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceScriptsRawPPath = os.getWWorkspaceScriptsRawPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceScriptsExistsPPath = os.getWWorkspaceScriptsExistsPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceScriptsGetHHash = os.getWWorkspaceScriptsGetHHash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceScriptsRawHPath = os.getWWorkspaceScriptsRawHPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceScriptsDeploymentStatusHHash =
  os.getWWorkspaceScriptsDeploymentStatusHHash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceScriptsCiTestResultsKindPath =
  os.getWWorkspaceScriptsCiTestResultsKindPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceScriptsCiTestResultsBatch =
  os.postWWorkspaceScriptsCiTestResultsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceScriptsTriggerCiTestsBatch =
  os.postWWorkspaceScriptsTriggerCiTestsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceScriptsCheckSchemaContracts =
  os.postWWorkspaceScriptsCheckSchemaContracts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceScriptsRawTempStore = os.postWWorkspaceScriptsRawTempStore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceScriptsRawTempDiff = os.postWWorkspaceScriptsRawTempDiff.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsListSelectedJobGroups =
  os.postWWorkspaceJobsListSelectedJobGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsRunPPath = os.postWWorkspaceJobsRunPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsRunWaitResultPPath = os.getWWorkspaceJobsRunWaitResultPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunWaitResultPPath = os.postWWorkspaceJobsRunWaitResultPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunWaitResultFPath = os.postWWorkspaceJobsRunWaitResultFPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsRunWaitResultFvVersion =
  os.getWWorkspaceJobsRunWaitResultFvVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsRunWaitResultFvVersion =
  os.postWWorkspaceJobsRunWaitResultFvVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsRunAndStreamFPath = os.getWWorkspaceJobsRunAndStreamFPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunAndStreamFPath = os.postWWorkspaceJobsRunAndStreamFPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsRunAndStreamFvVersion =
  os.getWWorkspaceJobsRunAndStreamFvVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsRunAndStreamFvVersion =
  os.postWWorkspaceJobsRunAndStreamFvVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsRunAndStreamPPath = os.getWWorkspaceJobsRunAndStreamPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunAndStreamPPath = os.postWWorkspaceJobsRunAndStreamPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsRunAndStreamHHash = os.getWWorkspaceJobsRunAndStreamHHash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunAndStreamHHash = os.postWWorkspaceJobsRunAndStreamHHash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsResultByIdFlowJobIdNodeId =
  os.getWWorkspaceJobsResultByIdFlowJobIdNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsFlowNestedApprovalsJobId =
  os.getWWorkspaceJobsFlowNestedApprovalsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsFlowApprovalStepDetailJobIdStepId =
  os.getWWorkspaceJobsFlowApprovalStepDetailJobIdStepId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsApprovalsWaiting = os.getWWorkspaceJobsApprovalsWaiting.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsJobViewTokenId = os.getWWorkspaceJobsJobViewTokenId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsJobPublicViewTokenId =
  os.getWWorkspaceJobsJobPublicViewTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceFlowsListPaths = os.getWWorkspaceFlowsListPaths.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceFlowsListSearch = os.getWWorkspaceFlowsListSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceRunnablesList = os.getWWorkspaceRunnablesList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceRunnablesCounts = os.getWWorkspaceRunnablesCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceFlowsList = os.getWWorkspaceFlowsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceFlowsHistoryPPath = os.getWWorkspaceFlowsHistoryPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceFlowsGetLatestVersionPath =
  os.getWWorkspaceFlowsGetLatestVersionPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceFlowsListPathsFromWorkspaceRunnableRunnableKindPath =
  os.getWWorkspaceFlowsListPathsFromWorkspaceRunnableRunnableKindPath.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getWWorkspaceFlowsListPathsLinkingAgentPath =
  os.getWWorkspaceFlowsListPathsLinkingAgentPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceFlowsGetVVersion = os.getWWorkspaceFlowsGetVVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceFlowsHistoryUpdateVVersion =
  os.postWWorkspaceFlowsHistoryUpdateVVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceFlowsGetPath = os.getWWorkspaceFlowsGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceFlowsDeploymentStatusPPath =
  os.getWWorkspaceFlowsDeploymentStatusPPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceFlowsGetTriggersCountPath =
  os.getWWorkspaceFlowsGetTriggersCountPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceFlowsListTokensPath = os.getWWorkspaceFlowsListTokensPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceFlowsToggleWorkspaceErrorHandlerPath =
  os.postWWorkspaceFlowsToggleWorkspaceErrorHandlerPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceFlowsExistsPath = os.getWWorkspaceFlowsExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceFlowsCreate = os.postWWorkspaceFlowsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceFlowsUpdatePath = os.postWWorkspaceFlowsUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceFlowsArchivePath = os.postWWorkspaceFlowsArchivePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceFlowsDeletePath = os.deleteWWorkspaceFlowsDeletePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceFlowConversationsList = os.getWWorkspaceFlowConversationsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceSlackAgentsChannels = os.getWWorkspaceSlackAgentsChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceSlackAgentsAvailableChannels =
  os.getWWorkspaceSlackAgentsAvailableChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceSlackAgentsStatus = os.getWWorkspaceSlackAgentsStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceSlackAgentsAgentChannelsPath =
  os.getWWorkspaceSlackAgentsAgentChannelsPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceSlackAgentsAgentChannelsPath =
  os.postWWorkspaceSlackAgentsAgentChannelsPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceSlackAgentsAgentChannelsPath =
  os.deleteWWorkspaceSlackAgentsAgentChannelsPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceFlowConversationsUpdateConversationId =
  os.postWWorkspaceFlowConversationsUpdateConversationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceFlowConversationsDeleteConversationId =
  os.deleteWWorkspaceFlowConversationsDeleteConversationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceFlowConversationsConversationIdMessages =
  os.getWWorkspaceFlowConversationsConversationIdMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAiComplete = os.postWWorkspaceAiComplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAiWebSearch = os.postWWorkspaceAiWebSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAiWebFetch = os.postWWorkspaceAiWebFetch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAiEvalsDatasetsList = os.getWWorkspaceAiEvalsDatasetsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAiEvalsDatasetsCreate = os.postWWorkspaceAiEvalsDatasetsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAiEvalsDatasetsGetPath = os.getWWorkspaceAiEvalsDatasetsGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAiEvalsDatasetsUpdatePath =
  os.postWWorkspaceAiEvalsDatasetsUpdatePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAiEvalsDatasetsDeletePath =
  os.postWWorkspaceAiEvalsDatasetsDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAiEvalsCasesListPath = os.getWWorkspaceAiEvalsCasesListPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAiEvalsSubjectState = os.getWWorkspaceAiEvalsSubjectState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAiEvalsRunPayload = os.getWWorkspaceAiEvalsRunPayload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAiEvalsScorerDefaults = os.getWWorkspaceAiEvalsScorerDefaults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAiEvalsScorersRecent = os.getWWorkspaceAiEvalsScorersRecent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAiEvalsExperimentsRun = os.postWWorkspaceAiEvalsExperimentsRun.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAiEvalsExperimentsCollect =
  os.postWWorkspaceAiEvalsExperimentsCollect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAiEvalsExperimentsListAll =
  os.getWWorkspaceAiEvalsExperimentsListAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAiEvalsExperimentsResultsPath =
  os.getWWorkspaceAiEvalsExperimentsResultsPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspacePathAutocompleteListPaths =
  os.getWWorkspacePathAutocompleteListPaths.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceRawAppsList = os.getWWorkspaceRawAppsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceSharedUiGet = os.getWWorkspaceSharedUiGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceSharedUiList = os.getWWorkspaceSharedUiList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceSharedUiVersion = os.getWWorkspaceSharedUiVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putWWorkspaceSharedUi = os.putWWorkspaceSharedUi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAiUsage = os.getWWorkspaceAiUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAiUsage = os.postWWorkspaceAiUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAiSessionToolsName = os.postWWorkspaceAiSessionToolsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAiSessionToolsSecretRequestOpen =
  os.postWWorkspaceAiSessionToolsSecretRequestOpen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAiSessionsList = os.getWWorkspaceAiSessionsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAiSessionsPull = os.postWWorkspaceAiSessionsPull.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAiSessionsPush = os.postWWorkspaceAiSessionsPush.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAiSharedArtifactsShare = os.postWWorkspaceAiSharedArtifactsShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAiSharedArtifactsStatus = os.getWWorkspaceAiSharedArtifactsStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAiSharedArtifactsList = os.getWWorkspaceAiSharedArtifactsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAiSharedArtifactsGetId = os.getWWorkspaceAiSharedArtifactsGetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceAiSharedArtifactsDeleteId =
  os.deleteWWorkspaceAiSharedArtifactsDeleteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAiSharedSessionsShare = os.postWWorkspaceAiSharedSessionsShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAiSharedSessionsStatus = os.getWWorkspaceAiSharedSessionsStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAiSharedSessionsList = os.getWWorkspaceAiSharedSessionsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAiSharedSessionsSetPublicId =
  os.postWWorkspaceAiSharedSessionsSetPublicId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAiUSharedSessionsGetId = os.getWWorkspaceAiUSharedSessionsGetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceAiSharedSessionsOpenedId =
  os.deleteWWorkspaceAiSharedSessionsOpenedId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceAiSharedSessionsDeleteId =
  os.deleteWWorkspaceAiSharedSessionsDeleteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAppsGetDataVSecretWithExtension =
  os.getWWorkspaceAppsGetDataVSecretWithExtension.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAppsListSearch = os.getWWorkspaceAppsListSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsList = os.getWWorkspaceAppsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAppsCreate = os.postWWorkspaceAppsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAppsCreateRaw = os.postWWorkspaceAppsCreateRaw.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsExistsPath = os.getWWorkspaceAppsExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsGetPPath = os.getWWorkspaceAppsGetPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAppsPreviewSdkToken = os.postWWorkspaceAppsPreviewSdkToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsEmbedTokenPPath = os.getWWorkspaceAppsEmbedTokenPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsGetLitePath = os.getWWorkspaceAppsGetLitePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsHistoryPPath = os.getWWorkspaceAppsHistoryPPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsGetLatestVersionPath =
  os.getWWorkspaceAppsGetLatestVersionPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAppsListPathsFromWorkspaceRunnableRunnableKindPath =
  os.getWWorkspaceAppsListPathsFromWorkspaceRunnableRunnableKindPath.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postWWorkspaceAppsHistoryUpdateAIdVVersion =
  os.postWWorkspaceAppsHistoryUpdateAIdVVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAppsUGuestEntryPath = os.getWWorkspaceAppsUGuestEntryPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsUPublicAppPath = os.getWWorkspaceAppsUPublicAppPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsUEmbedTokenSecret = os.getWWorkspaceAppsUEmbedTokenSecret.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsUPublicResourcePath = os.getWWorkspaceAppsUPublicResourcePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsSecretOfPath = os.getWWorkspaceAppsSecretOfPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsSecretOfLatestVersionPath =
  os.getWWorkspaceAppsSecretOfLatestVersionPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAppsGetVId = os.getWWorkspaceAppsGetVId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceAppsDeletePath = os.deleteWWorkspaceAppsDeletePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAppsUpdatePath = os.postWWorkspaceAppsUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAppsCreateRawSource = os.postWWorkspaceAppsCreateRawSource.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAppsUpdateRawSourcePath =
  os.postWWorkspaceAppsUpdateRawSourcePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAppsUpdateRawPath = os.postWWorkspaceAppsUpdateRawPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsCustomPathExistsCustomPath =
  os.getWWorkspaceAppsCustomPathExistsCustomPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAppsSignS3Objects = os.postWWorkspaceAppsSignS3Objects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAppsUExecuteComponentPath =
  os.postWWorkspaceAppsUExecuteComponentPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAppsUUploadS3FilePath = os.postWWorkspaceAppsUUploadS3FilePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceAppsUDeleteS3File = os.deleteWWorkspaceAppsUDeleteS3File.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsULoadFileMetadataPath =
  os.getWWorkspaceAppsULoadFileMetadataPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAppsULoadFilePreviewPath =
  os.getWWorkspaceAppsULoadFilePreviewPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAppsULoadParquetPreviewPath =
  os.getWWorkspaceAppsULoadParquetPreviewPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAppsULoadCsvPreviewPath = os.getWWorkspaceAppsULoadCsvPreviewPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsULoadTableCountPath = os.getWWorkspaceAppsULoadTableCountPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPath =
  os.getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsRunFPath = os.postWWorkspaceJobsRunFPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunFvVersion = os.postWWorkspaceJobsRunFvVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunBatchRerunJobs = os.postWWorkspaceJobsRunBatchRerunJobs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRestartFId = os.postWWorkspaceJobsRestartFId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunHHash = os.postWWorkspaceJobsRunHHash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunPreview = os.postWWorkspaceJobsRunPreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunInlinePreview = os.postWWorkspaceJobsRunInlinePreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunInlinePPath = os.postWWorkspaceJobsRunInlinePPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunInlineHHash = os.postWWorkspaceJobsRunInlineHHash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunWaitResultPreview =
  os.postWWorkspaceJobsRunWaitResultPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsWorkflowAsCodeJobIdEntrypoint =
  os.postWWorkspaceJobsWorkflowAsCodeJobIdEntrypoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsRunDependencies = os.postWWorkspaceJobsRunDependencies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunDependenciesAsync =
  os.postWWorkspaceJobsRunDependenciesAsync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsRunFlowDependenciesAsync =
  os.postWWorkspaceJobsRunFlowDependenciesAsync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsRunFlowTestPath = os.postWWorkspaceJobsRunFlowTestPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunPreviewFlow = os.postWWorkspaceJobsRunPreviewFlow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunAgentPath = os.postWWorkspaceJobsRunAgentPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRunWaitResultPreviewFlow =
  os.postWWorkspaceJobsRunWaitResultPreviewFlow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsRunDynamicSelect = os.postWWorkspaceJobsRunDynamicSelect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsQueueList = os.getWWorkspaceJobsQueueList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsQueueCount = os.getWWorkspaceJobsQueueCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsOldest = os.getWWorkspaceJobsOldest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsCompletedCount = os.getWWorkspaceJobsCompletedCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsCompletedCountJobs = os.getWWorkspaceJobsCompletedCountJobs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsListFilteredUuids = os.getWWorkspaceJobsListFilteredUuids.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsQueueListFilteredUuids =
  os.getWWorkspaceJobsQueueListFilteredUuids.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsQueueRunNowId = os.postWWorkspaceJobsQueueRunNowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsQueueCancelSelection =
  os.postWWorkspaceJobsQueueCancelSelection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsGetOtelTracesId = os.getWWorkspaceJobsGetOtelTracesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPath =
  os.postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPath.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPath =
  os.postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPath.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getWWorkspaceJobsCompletedList = os.getWWorkspaceJobsCompletedList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsCompletedExport = os.getWWorkspaceJobsCompletedExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsCompletedImport = os.postWWorkspaceJobsCompletedImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsQueueExport = os.getWWorkspaceJobsQueueExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsQueueImport = os.postWWorkspaceJobsQueueImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsDelete = os.postWWorkspaceJobsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsRecentRuns = os.getWWorkspaceJobsRecentRuns.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRecentRunsHide = os.postWWorkspaceJobsRecentRunsHide.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsRecentRunsUnhide = os.postWWorkspaceJobsRecentRunsUnhide.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsList = os.getWWorkspaceJobsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUGetId = os.getWWorkspaceJobsUGetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUGetRootJobIdId = os.getWWorkspaceJobsUGetRootJobIdId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsWorkerIsDrainingId = os.getWWorkspaceJobsWorkerIsDrainingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsUGetLogsId = os.getWWorkspaceJobsUGetLogsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsUGetFlowAllLogsId = os.getWWorkspaceJobsUGetFlowAllLogsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsUGetFlowAllLogsStructuredId =
  os.getWWorkspaceJobsUGetFlowAllLogsStructuredId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUGetFlowAllResultsId =
  os.getWWorkspaceJobsUGetFlowAllResultsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUGetCompletedLogsTailId =
  os.getWWorkspaceJobsUGetCompletedLogsTailId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUGetArgsId = os.getWWorkspaceJobsUGetArgsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsUQueueGetStartedAtByIds =
  os.postWWorkspaceJobsUQueueGetStartedAtByIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUGetupdateId = os.getWWorkspaceJobsUGetupdateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsUGetupdateSseId = os.getWWorkspaceJobsUGetupdateSseId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsUGetLogFilePath = os.getWWorkspaceJobsUGetLogFilePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsUGetFlowDebugInfoId = os.getWWorkspaceJobsUGetFlowDebugInfoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsUCompletedGetId = os.getWWorkspaceJobsUCompletedGetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsUCompletedGetResultId =
  os.getWWorkspaceJobsUCompletedGetResultId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUCompletedGetResultShapeId =
  os.getWWorkspaceJobsUCompletedGetResultShapeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUCompletedGetResultMaybeId =
  os.getWWorkspaceJobsUCompletedGetResultMaybeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUCompletedGetTimingId =
  os.getWWorkspaceJobsUCompletedGetTimingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUDispatchEventsId = os.getWWorkspaceJobsUDispatchEventsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsAssetDispatchEdges = os.getWWorkspaceJobsAssetDispatchEdges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsCompletedDeleteId = os.postWWorkspaceJobsCompletedDeleteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsCompletedResolve = os.postWWorkspaceJobsCompletedResolve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsCompletedUnresolve = os.postWWorkspaceJobsCompletedUnresolve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsUQueueCancelId = os.postWWorkspaceJobsUQueueCancelId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsUQueueCancelPersistentPath =
  os.postWWorkspaceJobsUQueueCancelPersistentPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsUQueueForceCancelId =
  os.postWWorkspaceJobsUQueueForceCancelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsQueuePositionScheduledFor =
  os.getWWorkspaceJobsQueuePositionScheduledFor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsQueueScheduledForId = os.getWWorkspaceJobsQueueScheduledForId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsJobSignatureIdResumeId =
  os.getWWorkspaceJobsJobSignatureIdResumeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsResumeUrlsIdResumeId =
  os.getWWorkspaceJobsResumeUrlsIdResumeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsWacApprovalUrlsIdStepKey =
  os.getWWorkspaceJobsWacApprovalUrlsIdStepKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsSlackApprovalId = os.getWWorkspaceJobsSlackApprovalId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsTeamsApprovalId = os.getWWorkspaceJobsTeamsApprovalId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsUFlowResumeSuspendedJobId =
  os.postWWorkspaceJobsUFlowResumeSuspendedJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUFlowApprovalInfoJobId =
  os.getWWorkspaceJobsUFlowApprovalInfoJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUResumeIdResumeIdSignature =
  os.getWWorkspaceJobsUResumeIdResumeIdSignature.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsUResumeIdResumeIdSignature =
  os.postWWorkspaceJobsUResumeIdResumeIdSignature.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsFlowUserStatesIdKey = os.getWWorkspaceJobsFlowUserStatesIdKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobsFlowUserStatesIdKey =
  os.postWWorkspaceJobsFlowUserStatesIdKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsFlowResumeId = os.postWWorkspaceJobsFlowResumeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsUCancelIdResumeIdSignature =
  os.getWWorkspaceJobsUCancelIdResumeIdSignature.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobsUCancelIdResumeIdSignature =
  os.postWWorkspaceJobsUCancelIdResumeIdSignature.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsUGetFlowIdResumeIdSignature =
  os.getWWorkspaceJobsUGetFlowIdResumeIdSignature.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceSchedulesCreate = os.postWWorkspaceSchedulesCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceSchedulesUpdatePath = os.postWWorkspaceSchedulesUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceSchedulesSetenabledPath =
  os.postWWorkspaceSchedulesSetenabledPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceSchedulesDeletePath = os.deleteWWorkspaceSchedulesDeletePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceSchedulesGetPath = os.getWWorkspaceSchedulesGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceSchedulesExistsPath = os.getWWorkspaceSchedulesExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceSchedulesList = os.getWWorkspaceSchedulesList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceSchedulesListWithJobs = os.getWWorkspaceSchedulesListWithJobs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceSchedulesSetdefaulthandler =
  os.postWWorkspaceSchedulesSetdefaulthandler.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceOpenapiGenerate = os.postWWorkspaceOpenapiGenerate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceOpenapiDownload = os.postWWorkspaceOpenapiDownload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHttpTriggersCreateMany = os.postWWorkspaceHttpTriggersCreateMany.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHttpTriggersCreate = os.postWWorkspaceHttpTriggersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHttpTriggersUpdatePath = os.postWWorkspaceHttpTriggersUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceHttpTriggersDeletePath =
  os.deleteWWorkspaceHttpTriggersDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceHttpTriggersGetPath = os.getWWorkspaceHttpTriggersGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceHttpTriggersList = os.getWWorkspaceHttpTriggersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceHttpTriggersExistsPath = os.getWWorkspaceHttpTriggersExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHttpTriggersRouteExists =
  os.postWWorkspaceHttpTriggersRouteExists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceHttpTriggersSetmodePath =
  os.postWWorkspaceHttpTriggersSetmodePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWebsocketTriggersCreate =
  os.postWWorkspaceWebsocketTriggersCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWebsocketTriggersUpdatePath =
  os.postWWorkspaceWebsocketTriggersUpdatePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceWebsocketTriggersDeletePath =
  os.deleteWWorkspaceWebsocketTriggersDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWebsocketTriggersGetPath =
  os.getWWorkspaceWebsocketTriggersGetPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceWebsocketTriggersList = os.getWWorkspaceWebsocketTriggersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceWebsocketTriggersExistsPath =
  os.getWWorkspaceWebsocketTriggersExistsPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWebsocketTriggersSetmodePath =
  os.postWWorkspaceWebsocketTriggersSetmodePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceWebsocketTriggersTest = os.postWWorkspaceWebsocketTriggersTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceKafkaTriggersCreate = os.postWWorkspaceKafkaTriggersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceKafkaTriggersUpdatePath =
  os.postWWorkspaceKafkaTriggersUpdatePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceKafkaTriggersDeletePath =
  os.deleteWWorkspaceKafkaTriggersDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceKafkaTriggersGetPath = os.getWWorkspaceKafkaTriggersGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceKafkaTriggersList = os.getWWorkspaceKafkaTriggersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceKafkaTriggersExistsPath = os.getWWorkspaceKafkaTriggersExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceKafkaTriggersSetmodePath =
  os.postWWorkspaceKafkaTriggersSetmodePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceKafkaTriggersTest = os.postWWorkspaceKafkaTriggersTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceKafkaTriggersResetOffsetsPath =
  os.postWWorkspaceKafkaTriggersResetOffsetsPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceKafkaTriggersCommitOffsetsPath =
  os.postWWorkspaceKafkaTriggersCommitOffsetsPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceNatsTriggersCreate = os.postWWorkspaceNatsTriggersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceNatsTriggersUpdatePath = os.postWWorkspaceNatsTriggersUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceNatsTriggersDeletePath =
  os.deleteWWorkspaceNatsTriggersDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNatsTriggersGetPath = os.getWWorkspaceNatsTriggersGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceNatsTriggersList = os.getWWorkspaceNatsTriggersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceNatsTriggersExistsPath = os.getWWorkspaceNatsTriggersExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceNatsTriggersSetmodePath =
  os.postWWorkspaceNatsTriggersSetmodePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceNatsTriggersTest = os.postWWorkspaceNatsTriggersTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceSqsTriggersCreate = os.postWWorkspaceSqsTriggersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceSqsTriggersUpdatePath = os.postWWorkspaceSqsTriggersUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceSqsTriggersDeletePath =
  os.deleteWWorkspaceSqsTriggersDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceSqsTriggersGetPath = os.getWWorkspaceSqsTriggersGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceSqsTriggersList = os.getWWorkspaceSqsTriggersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceSqsTriggersExistsPath = os.getWWorkspaceSqsTriggersExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceSqsTriggersSetmodePath = os.postWWorkspaceSqsTriggersSetmodePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceSqsTriggersTest = os.postWWorkspaceSqsTriggersTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceNativeTriggersIntegrationsList =
  os.getWWorkspaceNativeTriggersIntegrationsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNativeTriggersIntegrationsWorkspaceApps =
  os.getWWorkspaceNativeTriggersIntegrationsWorkspaceApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopes =
  os.getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopes.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getWWorkspaceNativeTriggersIntegrationsServiceNameExists =
  os.getWWorkspaceNativeTriggersIntegrationsServiceNameExists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceNativeTriggersIntegrationsServiceNameCreate =
  os.postWWorkspaceNativeTriggersIntegrationsServiceNameCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceNativeTriggersIntegrationsServiceNameGenerateConnectUrl =
  os.postWWorkspaceNativeTriggersIntegrationsServiceNameGenerateConnectUrl.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailable =
  os.getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailable.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getWWorkspaceNativeTriggersIntegrationsServiceNameConnections =
  os.getWWorkspaceNativeTriggersIntegrationsServiceNameConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDelete =
  os.deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDelete.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postWWorkspaceNativeTriggersIntegrationsServiceNameWorkspaceConnection =
  os.postWWorkspaceNativeTriggersIntegrationsServiceNameWorkspaceConnection.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteWWorkspaceNativeTriggersIntegrationsServiceNameDelete =
  os.deleteWWorkspaceNativeTriggersIntegrationsServiceNameDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceNativeTriggersIntegrationsServiceNameCallback =
  os.postWWorkspaceNativeTriggersIntegrationsServiceNameCallback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceNativeTriggersServiceNameCreate =
  os.postWWorkspaceNativeTriggersServiceNameCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceNativeTriggersServiceNameUpdateExternalId =
  os.postWWorkspaceNativeTriggersServiceNameUpdateExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNativeTriggersServiceNameGetExternalId =
  os.getWWorkspaceNativeTriggersServiceNameGetExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceNativeTriggersServiceNameDeleteExternalId =
  os.deleteWWorkspaceNativeTriggersServiceNameDeleteExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceNativeTriggersServiceNameSetenabledExternalId =
  os.postWWorkspaceNativeTriggersServiceNameSetenabledExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNativeTriggersServiceNameList =
  os.getWWorkspaceNativeTriggersServiceNameList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNativeTriggersServiceNameExistsExternalId =
  os.getWWorkspaceNativeTriggersServiceNameExistsExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceNativeTriggersServiceNameSync =
  os.postWWorkspaceNativeTriggersServiceNameSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNativeTriggersNextcloudEvents =
  os.getWWorkspaceNativeTriggersNextcloudEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNativeTriggersGoogleCalendars =
  os.getWWorkspaceNativeTriggersGoogleCalendars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNativeTriggersGoogleDriveFiles =
  os.getWWorkspaceNativeTriggersGoogleDriveFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNativeTriggersGoogleDriveSharedDrives =
  os.getWWorkspaceNativeTriggersGoogleDriveSharedDrives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceNativeTriggersGithubRepos =
  os.getWWorkspaceNativeTriggersGithubRepos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceMqttTriggersCreate = os.postWWorkspaceMqttTriggersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceMqttTriggersUpdatePath = os.postWWorkspaceMqttTriggersUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceMqttTriggersDeletePath =
  os.deleteWWorkspaceMqttTriggersDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceMqttTriggersGetPath = os.getWWorkspaceMqttTriggersGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceMqttTriggersList = os.getWWorkspaceMqttTriggersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceMqttTriggersExistsPath = os.getWWorkspaceMqttTriggersExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceMqttTriggersSetmodePath =
  os.postWWorkspaceMqttTriggersSetmodePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceMqttTriggersTest = os.postWWorkspaceMqttTriggersTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAmqpTriggersCreate = os.postWWorkspaceAmqpTriggersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAmqpTriggersUpdatePath = os.postWWorkspaceAmqpTriggersUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceAmqpTriggersDeletePath =
  os.deleteWWorkspaceAmqpTriggersDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAmqpTriggersGetPath = os.getWWorkspaceAmqpTriggersGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAmqpTriggersList = os.getWWorkspaceAmqpTriggersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAmqpTriggersExistsPath = os.getWWorkspaceAmqpTriggersExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAmqpTriggersSetmodePath =
  os.postWWorkspaceAmqpTriggersSetmodePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAmqpTriggersTest = os.postWWorkspaceAmqpTriggersTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGcpTriggersCreate = os.postWWorkspaceGcpTriggersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGcpTriggersUpdatePath = os.postWWorkspaceGcpTriggersUpdatePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceGcpTriggersDeletePath =
  os.deleteWWorkspaceGcpTriggersDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceGcpTriggersGetPath = os.getWWorkspaceGcpTriggersGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceGcpTriggersList = os.getWWorkspaceGcpTriggersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceGcpTriggersExistsPath = os.getWWorkspaceGcpTriggersExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGcpTriggersSetmodePath = os.postWWorkspaceGcpTriggersSetmodePath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGcpTriggersTest = os.postWWorkspaceGcpTriggersTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceGcpTriggersSubscriptionsDeletePath =
  os.deleteWWorkspaceGcpTriggersSubscriptionsDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceGcpTriggersSubscriptionsDelete =
  os.deleteWWorkspaceGcpTriggersSubscriptionsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceGcpTriggersTopicsListPath =
  os.getWWorkspaceGcpTriggersTopicsListPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceGcpTriggersTopicsList = os.getWWorkspaceGcpTriggersTopicsList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGcpTriggersSubscriptionsListPath =
  os.postWWorkspaceGcpTriggersSubscriptionsListPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceGcpTriggersSubscriptionsList =
  os.postWWorkspaceGcpTriggersSubscriptionsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAzureTriggersCreate = os.postWWorkspaceAzureTriggersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAzureTriggersUpdatePath =
  os.postWWorkspaceAzureTriggersUpdatePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceAzureTriggersDeletePath =
  os.deleteWWorkspaceAzureTriggersDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAzureTriggersGetPath = os.getWWorkspaceAzureTriggersGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAzureTriggersList = os.getWWorkspaceAzureTriggersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAzureTriggersExistsPath = os.getWWorkspaceAzureTriggersExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAzureTriggersSetmodePath =
  os.postWWorkspaceAzureTriggersSetmodePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAzureTriggersTest = os.postWWorkspaceAzureTriggersTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAzureTriggersNamespacesTopicsListPath =
  os.postWWorkspaceAzureTriggersNamespacesTopicsListPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAzureTriggersNamespacesSubscriptionsListPath =
  os.postWWorkspaceAzureTriggersNamespacesSubscriptionsListPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceAzureTriggersSubscriptionsDeletePath =
  os.deleteWWorkspaceAzureTriggersSubscriptionsDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAzureTriggersNamespacesListPath =
  os.postWWorkspaceAzureTriggersNamespacesListPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAzureTriggersBasicTopicsListPath =
  os.postWWorkspaceAzureTriggersBasicTopicsListPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspacePostgresTriggersPostgresVersionPath =
  os.getWWorkspacePostgresTriggersPostgresVersionPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspacePostgresTriggersIsValidPostgresConfigurationPath =
  os.getWWorkspacePostgresTriggersIsValidPostgresConfigurationPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspacePostgresTriggersCreateTemplateScript =
  os.postWWorkspacePostgresTriggersCreateTemplateScript.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspacePostgresTriggersGetTemplateScriptId =
  os.getWWorkspacePostgresTriggersGetTemplateScriptId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspacePostgresTriggersSlotListPath =
  os.getWWorkspacePostgresTriggersSlotListPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspacePostgresTriggersSlotCreatePath =
  os.postWWorkspacePostgresTriggersSlotCreatePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspacePostgresTriggersSlotDeletePath =
  os.deleteWWorkspacePostgresTriggersSlotDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspacePostgresTriggersPublicationListPath =
  os.getWWorkspacePostgresTriggersPublicationListPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspacePostgresTriggersPublicationGetPublicationPath =
  os.getWWorkspacePostgresTriggersPublicationGetPublicationPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspacePostgresTriggersPublicationCreatePublicationPath =
  os.postWWorkspacePostgresTriggersPublicationCreatePublicationPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspacePostgresTriggersPublicationUpdatePublicationPath =
  os.postWWorkspacePostgresTriggersPublicationUpdatePublicationPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspacePostgresTriggersPublicationDeletePublicationPath =
  os.deleteWWorkspacePostgresTriggersPublicationDeletePublicationPath.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postWWorkspacePostgresTriggersCreate = os.postWWorkspacePostgresTriggersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspacePostgresTriggersUpdatePath =
  os.postWWorkspacePostgresTriggersUpdatePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspacePostgresTriggersDeletePath =
  os.deleteWWorkspacePostgresTriggersDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspacePostgresTriggersGetPath = os.getWWorkspacePostgresTriggersGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspacePostgresTriggersList = os.getWWorkspacePostgresTriggersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspacePostgresTriggersExistsPath =
  os.getWWorkspacePostgresTriggersExistsPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspacePostgresTriggersSetmodePath =
  os.postWWorkspacePostgresTriggersSetmodePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspacePostgresTriggersTest = os.postWWorkspacePostgresTriggersTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceEmailTriggersCreate = os.postWWorkspaceEmailTriggersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceEmailTriggersUpdatePath =
  os.postWWorkspaceEmailTriggersUpdatePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceEmailTriggersDeletePath =
  os.deleteWWorkspaceEmailTriggersDeletePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceEmailTriggersGetPath = os.getWWorkspaceEmailTriggersGetPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceEmailTriggersList = os.getWWorkspaceEmailTriggersList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceEmailTriggersExistsPath = os.getWWorkspaceEmailTriggersExistsPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceEmailTriggersLocalPartExists =
  os.postWWorkspaceEmailTriggersLocalPartExists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceEmailTriggersSetmodePath =
  os.postWWorkspaceEmailTriggersSetmodePath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceGroupsList = os.getWWorkspaceGroupsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceGroupsListnames = os.getWWorkspaceGroupsListnames.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGroupsCreate = os.postWWorkspaceGroupsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGroupsUpdateName = os.postWWorkspaceGroupsUpdateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceGroupsDeleteName = os.deleteWWorkspaceGroupsDeleteName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceGroupsGetName = os.getWWorkspaceGroupsGetName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGroupsAdduserName = os.postWWorkspaceGroupsAdduserName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceGroupsRemoveuserName = os.postWWorkspaceGroupsRemoveuserName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceGroupsHistoryGetName = os.getWWorkspaceGroupsHistoryGetName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceTriggersHistoryList = os.getWWorkspaceTriggersHistoryList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceFoldersList = os.getWWorkspaceFoldersList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceFoldersListnames = os.getWWorkspaceFoldersListnames.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceFoldersCreate = os.postWWorkspaceFoldersCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceFoldersUpdateName = os.postWWorkspaceFoldersUpdateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceFoldersDeleteName = os.deleteWWorkspaceFoldersDeleteName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceFoldersGetName = os.getWWorkspaceFoldersGetName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceFoldersExistsName = os.getWWorkspaceFoldersExistsName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceFoldersGetusageName = os.getWWorkspaceFoldersGetusageName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceFoldersAddownerName = os.postWWorkspaceFoldersAddownerName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceFoldersRemoveownerName = os.postWWorkspaceFoldersRemoveownerName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceFoldersHistoryGetName = os.getWWorkspaceFoldersHistoryGetName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAccessGet = os.getWWorkspaceAccessGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAclsGetKindPath = os.getWWorkspaceAclsGetKindPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAclsAddKindPath = os.postWWorkspaceAclsAddKindPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceAclsRemoveKindPath = os.postWWorkspaceAclsRemoveKindPath.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceCaptureSetConfig = os.postWWorkspaceCaptureSetConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceCapturePingConfigTriggerKindRunnableKindPath =
  os.postWWorkspaceCapturePingConfigTriggerKindRunnableKindPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceCaptureGetConfigsRunnableKindPath =
  os.getWWorkspaceCaptureGetConfigsRunnableKindPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceCaptureListRunnableKindPath =
  os.getWWorkspaceCaptureListRunnableKindPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceCaptureMoveRunnableKindPath =
  os.postWWorkspaceCaptureMoveRunnableKindPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceCaptureId = os.getWWorkspaceCaptureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceCaptureId = os.deleteWWorkspaceCaptureId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceFavoritesStar = os.postWWorkspaceFavoritesStar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceFavoritesUnstar = os.postWWorkspaceFavoritesUnstar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceInputsHistory = os.getWWorkspaceInputsHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceInputsJobOrInputIdArgs = os.getWWorkspaceInputsJobOrInputIdArgs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceInputsList = os.getWWorkspaceInputsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceInputsCreate = os.postWWorkspaceInputsCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceInputsUpdate = os.postWWorkspaceInputsUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceInputsDeleteInput = os.postWWorkspaceInputsDeleteInput.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobHelpersDuckdbConnectionSettings =
  os.postWWorkspaceJobHelpersDuckdbConnectionSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobHelpersV2DuckdbConnectionSettings =
  os.postWWorkspaceJobHelpersV2DuckdbConnectionSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobHelpersPolarsConnectionSettings =
  os.postWWorkspaceJobHelpersPolarsConnectionSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobHelpersV2PolarsConnectionSettings =
  os.postWWorkspaceJobHelpersV2PolarsConnectionSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobHelpersV2S3ResourceInfo =
  os.postWWorkspaceJobHelpersV2S3ResourceInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersV2S3ProxyBucket =
  os.getWWorkspaceJobHelpersV2S3ProxyBucket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersTestConnection =
  os.getWWorkspaceJobHelpersTestConnection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersStorageUsage = os.getWWorkspaceJobHelpersStorageUsage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobHelpersListStoredFiles =
  os.getWWorkspaceJobHelpersListStoredFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersListStoredFilesPaged =
  os.getWWorkspaceJobHelpersListStoredFilesPaged.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersLoadFileMetadata =
  os.getWWorkspaceJobHelpersLoadFileMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersLoadFilePreview =
  os.getWWorkspaceJobHelpersLoadFilePreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersListGitRepoFiles =
  os.getWWorkspaceJobHelpersListGitRepoFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersLoadGitRepoFilePreview =
  os.getWWorkspaceJobHelpersLoadGitRepoFilePreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersLoadGitRepoFileMetadata =
  os.getWWorkspaceJobHelpersLoadGitRepoFileMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersCheckS3FolderExists =
  os.getWWorkspaceJobHelpersCheckS3FolderExists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersLoadParquetPreviewPath =
  os.getWWorkspaceJobHelpersLoadParquetPreviewPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersLoadTableCountPath =
  os.getWWorkspaceJobHelpersLoadTableCountPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersLoadCsvPreviewPath =
  os.getWWorkspaceJobHelpersLoadCsvPreviewPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWWorkspaceJobHelpersDeleteS3File =
  os.deleteWWorkspaceJobHelpersDeleteS3File.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersMoveS3File = os.getWWorkspaceJobHelpersMoveS3File.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobHelpersUploadS3File = os.postWWorkspaceJobHelpersUploadS3File.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorage =
  os.postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersDownloadS3File =
  os.getWWorkspaceJobHelpersDownloadS3File.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobHelpersDownloadS3ParquetFileAsCsv =
  os.getWWorkspaceJobHelpersDownloadS3ParquetFileAsCsv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceJobMetricsGetId = os.postWWorkspaceJobMetricsGetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceJobMetricsSetProgressId =
  os.postWWorkspaceJobMetricsSetProgressId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobMetricsGetProgressId = os.getWWorkspaceJobMetricsGetProgressId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceConcurrencyGroupsListJobs =
  os.getWWorkspaceConcurrencyGroupsListJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAssetsList = os.getWWorkspaceAssetsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceAssetsListByUsages = os.postWWorkspaceAssetsListByUsages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAssetsListFavorites = os.getWWorkspaceAssetsListFavorites.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAssetsGraph = os.getWWorkspaceAssetsGraph.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceAssetsColumnLineage = os.getWWorkspaceAssetsColumnLineage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAssetsMacros = os.getWWorkspaceAssetsMacros.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAssetsPipelines = os.getWWorkspaceAssetsPipelines.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAssetsPartitions = os.getWWorkspaceAssetsPartitions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsDbtResumableId = os.getWWorkspaceJobsDbtResumableId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsDbtResumableScriptPPath =
  os.getWWorkspaceJobsDbtResumableScriptPPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceJobsDbtGraphId = os.getWWorkspaceJobsDbtGraphId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsDbtColumnLineageId = os.getWWorkspaceJobsDbtColumnLineageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsRunProgressId = os.getWWorkspaceJobsRunProgressId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceJobsRunAssetsId = os.getWWorkspaceJobsRunAssetsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAssetsPartitionsInRange = os.getWWorkspaceAssetsPartitionsInRange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceAssetsAssetSchemas = os.getWWorkspaceAssetsAssetSchemas.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceVolumesList = os.getWWorkspaceVolumesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceVolumesStorage = os.getWWorkspaceVolumesStorage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceVolumesCreate = os.postWWorkspaceVolumesCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWWorkspaceVolumesDeleteName = os.deleteWWorkspaceVolumesDeleteName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHubPublishDraft = os.postWWorkspaceHubPublishDraft.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHubScripts = os.postWWorkspaceHubScripts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceHubFlows = os.postWWorkspaceHubFlows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceHubApps = os.postWWorkspaceHubApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceHubRawApps = os.postWWorkspaceHubRawApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceHubRawAppsIdRecording = os.postWWorkspaceHubRawAppsIdRecording.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHubScriptsAskIdRecording =
  os.postWWorkspaceHubScriptsAskIdRecording.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceHubFlowsFlowIdRecording =
  os.postWWorkspaceHubFlowsFlowIdRecording.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceHubProjectsSlugPipelineRecording =
  os.postWWorkspaceHubProjectsSlugPipelineRecording.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceHubResourceTypes = os.postWWorkspaceHubResourceTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHubResources = os.postWWorkspaceHubResources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHubTriggers = os.postWWorkspaceHubTriggers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHubMigrations = os.postWWorkspaceHubMigrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWWorkspaceHubProjectsSlugExport = os.getWWorkspaceHubProjectsSlugExport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHubProjectsSlugLogo = os.postWWorkspaceHubProjectsSlugLogo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHubProjectsSlugSubmit = os.postWWorkspaceHubProjectsSlugSubmit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWWorkspaceHubProjectsSlugWithdraw =
  os.postWWorkspaceHubProjectsSlugWithdraw.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWWorkspaceHubProjectsSlugDiscardUpdate =
  os.postWWorkspaceHubProjectsSlugDiscardUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceHubProjects = os.getWWorkspaceHubProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWWorkspaceHubProject = os.getWWorkspaceHubProject.handler(async ({ input }) => { throw new Error('Not implemented') })
