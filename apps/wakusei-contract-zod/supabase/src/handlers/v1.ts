import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1BranchesBranchIdOrRef = os.getV1BranchesBranchIdOrRef.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1BranchesBranchIdOrRef = os.deleteV1BranchesBranchIdOrRef.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1BranchesBranchIdOrRef = os.patchV1BranchesBranchIdOrRef.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BranchesBranchIdOrRefPush = os.postV1BranchesBranchIdOrRefPush.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BranchesBranchIdOrRefMerge = os.postV1BranchesBranchIdOrRefMerge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BranchesBranchIdOrRefReset = os.postV1BranchesBranchIdOrRefReset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BranchesBranchIdOrRefRestore = os.postV1BranchesBranchIdOrRefRestore.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BranchesBranchIdOrRefDiff = os.getV1BranchesBranchIdOrRefDiff.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Projects = os.getV1Projects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Projects = os.postV1Projects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsAvailableRegions = os.getV1ProjectsAvailableRegions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Organizations = os.getV1Organizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Organizations = os.postV1Organizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OauthAuthorize = os.getV1OauthAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OauthToken = os.postV1OauthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OauthRevoke = os.postV1OauthRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OauthAuthorizeProjectClaim = os.getV1OauthAuthorizeProjectClaim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Snippets = os.getV1Snippets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SnippetsId = os.getV1SnippetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Profile = os.getV1Profile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefActions = os.getV1ProjectsRefActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefActionsRunId = os.getV1ProjectsRefActionsRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProjectsRefActionsRunIdStatus = os.patchV1ProjectsRefActionsRunIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefActionsRunIdLogs = os.getV1ProjectsRefActionsRunIdLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefApiKeys = os.getV1ProjectsRefApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefApiKeys = os.postV1ProjectsRefApiKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefApiKeysLegacy = os.getV1ProjectsRefApiKeysLegacy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ProjectsRefApiKeysLegacy = os.putV1ProjectsRefApiKeysLegacy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefApiKeysId = os.getV1ProjectsRefApiKeysId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProjectsRefApiKeysId = os.deleteV1ProjectsRefApiKeysId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProjectsRefApiKeysId = os.patchV1ProjectsRefApiKeysId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefBranches = os.getV1ProjectsRefBranches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefBranches = os.postV1ProjectsRefBranches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProjectsRefBranches = os.deleteV1ProjectsRefBranches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefBranchesName = os.getV1ProjectsRefBranchesName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefCustomHostname = os.getV1ProjectsRefCustomHostname.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProjectsRefCustomHostname = os.deleteV1ProjectsRefCustomHostname.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefCustomHostnameInitialize =
  os.postV1ProjectsRefCustomHostnameInitialize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefCustomHostnameReverify =
  os.postV1ProjectsRefCustomHostnameReverify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefCustomHostnameActivate =
  os.postV1ProjectsRefCustomHostnameActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefJitAccess = os.getV1ProjectsRefJitAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ProjectsRefJitAccess = os.putV1ProjectsRefJitAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefNetworkBansRetrieve = os.postV1ProjectsRefNetworkBansRetrieve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefNetworkBansRetrieveEnriched =
  os.postV1ProjectsRefNetworkBansRetrieveEnriched.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsRefNetworkBans = os.deleteV1ProjectsRefNetworkBans.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefNetworkRestrictions = os.getV1ProjectsRefNetworkRestrictions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProjectsRefNetworkRestrictions =
  os.patchV1ProjectsRefNetworkRestrictions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefNetworkRestrictionsApply =
  os.postV1ProjectsRefNetworkRestrictionsApply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefNetworkRestrictionsReview =
  os.postV1ProjectsRefNetworkRestrictionsReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefPgsodium = os.getV1ProjectsRefPgsodium.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ProjectsRefPgsodium = os.putV1ProjectsRefPgsodium.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefPostgrest = os.getV1ProjectsRefPostgrest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProjectsRefPostgrest = os.patchV1ProjectsRefPostgrest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRef = os.getV1ProjectsRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsRef = os.deleteV1ProjectsRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ProjectsRef = os.patchV1ProjectsRef.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefSecrets = os.getV1ProjectsRefSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefSecrets = os.postV1ProjectsRefSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsRefSecrets = os.deleteV1ProjectsRefSecrets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefSslEnforcement = os.getV1ProjectsRefSslEnforcement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ProjectsRefSslEnforcement = os.putV1ProjectsRefSslEnforcement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefTypesTypescript = os.getV1ProjectsRefTypesTypescript.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefVanitySubdomain = os.getV1ProjectsRefVanitySubdomain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProjectsRefVanitySubdomain = os.deleteV1ProjectsRefVanitySubdomain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefVanitySubdomainCheckAvailability =
  os.postV1ProjectsRefVanitySubdomainCheckAvailability.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefVanitySubdomainActivate =
  os.postV1ProjectsRefVanitySubdomainActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefUpgrade = os.postV1ProjectsRefUpgrade.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefUpgradeEligibility = os.getV1ProjectsRefUpgradeEligibility.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefUpgradeStatus = os.getV1ProjectsRefUpgradeStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefReadonly = os.getV1ProjectsRefReadonly.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefReadonlyTemporaryDisable =
  os.postV1ProjectsRefReadonlyTemporaryDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefReadReplicasSetup = os.postV1ProjectsRefReadReplicasSetup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefReadReplicasRemove = os.postV1ProjectsRefReadReplicasRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefHealth = os.getV1ProjectsRefHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefConfigAuthSigningKeysLegacy =
  os.getV1ProjectsRefConfigAuthSigningKeysLegacy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefConfigAuthSigningKeysLegacy =
  os.postV1ProjectsRefConfigAuthSigningKeysLegacy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefConfigAuthSigningKeys =
  os.getV1ProjectsRefConfigAuthSigningKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefConfigAuthSigningKeys =
  os.postV1ProjectsRefConfigAuthSigningKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefConfigAuthSigningKeysId =
  os.getV1ProjectsRefConfigAuthSigningKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsRefConfigAuthSigningKeysId =
  os.deleteV1ProjectsRefConfigAuthSigningKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ProjectsRefConfigAuthSigningKeysId =
  os.patchV1ProjectsRefConfigAuthSigningKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefConfigAuth = os.getV1ProjectsRefConfigAuth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProjectsRefConfigAuth = os.patchV1ProjectsRefConfigAuth.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefConfigAuthThirdPartyAuth =
  os.getV1ProjectsRefConfigAuthThirdPartyAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefConfigAuthThirdPartyAuth =
  os.postV1ProjectsRefConfigAuthThirdPartyAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefConfigAuthThirdPartyAuthTpaId =
  os.getV1ProjectsRefConfigAuthThirdPartyAuthTpaId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsRefConfigAuthThirdPartyAuthTpaId =
  os.deleteV1ProjectsRefConfigAuthThirdPartyAuthTpaId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefPause = os.postV1ProjectsRefPause.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefRestart = os.postV1ProjectsRefRestart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefRestore = os.getV1ProjectsRefRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefRestore = os.postV1ProjectsRefRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefRestoreCancel = os.postV1ProjectsRefRestoreCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefBillingAddons = os.getV1ProjectsRefBillingAddons.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProjectsRefBillingAddons = os.patchV1ProjectsRefBillingAddons.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProjectsRefBillingAddonsAddonVariant =
  os.deleteV1ProjectsRefBillingAddonsAddonVariant.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefClaimToken = os.getV1ProjectsRefClaimToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefClaimToken = os.postV1ProjectsRefClaimToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProjectsRefClaimToken = os.deleteV1ProjectsRefClaimToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefAdvisorsPerformance = os.getV1ProjectsRefAdvisorsPerformance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefAdvisorsSecurity = os.getV1ProjectsRefAdvisorsSecurity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefAnalyticsEndpointsLogsAll =
  os.getV1ProjectsRefAnalyticsEndpointsLogsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefAnalyticsEndpointsLogs =
  os.getV1ProjectsRefAnalyticsEndpointsLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefAnalyticsEndpointsLogs =
  os.postV1ProjectsRefAnalyticsEndpointsLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefAnalyticsEndpointsUsageApiCounts =
  os.getV1ProjectsRefAnalyticsEndpointsUsageApiCounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefAnalyticsEndpointsUsageApiRequestsCount =
  os.getV1ProjectsRefAnalyticsEndpointsUsageApiRequestsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefAnalyticsEndpointsFunctionsCombinedStats =
  os.getV1ProjectsRefAnalyticsEndpointsFunctionsCombinedStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefAnalyticsEndpointsMetrics =
  os.getV1ProjectsRefAnalyticsEndpointsMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefCliLoginRole = os.postV1ProjectsRefCliLoginRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProjectsRefCliLoginRole = os.deleteV1ProjectsRefCliLoginRole.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefDatabaseMigrations = os.getV1ProjectsRefDatabaseMigrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefDatabaseMigrations = os.postV1ProjectsRefDatabaseMigrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ProjectsRefDatabaseMigrations = os.putV1ProjectsRefDatabaseMigrations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProjectsRefDatabaseMigrations =
  os.deleteV1ProjectsRefDatabaseMigrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefDatabaseMigrationsVersion =
  os.getV1ProjectsRefDatabaseMigrationsVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ProjectsRefDatabaseMigrationsVersion =
  os.patchV1ProjectsRefDatabaseMigrationsVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefDatabaseQuery = os.postV1ProjectsRefDatabaseQuery.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefDatabaseQueryReadOnly =
  os.postV1ProjectsRefDatabaseQueryReadOnly.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefDatabaseWebhooksEnable =
  os.postV1ProjectsRefDatabaseWebhooksEnable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefDatabaseContext = os.getV1ProjectsRefDatabaseContext.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProjectsRefDatabasePassword = os.patchV1ProjectsRefDatabasePassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefDatabaseJit = os.getV1ProjectsRefDatabaseJit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefDatabaseJit = os.postV1ProjectsRefDatabaseJit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ProjectsRefDatabaseJit = os.putV1ProjectsRefDatabaseJit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefDatabaseJitList = os.getV1ProjectsRefDatabaseJitList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefDatabaseJitInvite = os.postV1ProjectsRefDatabaseJitInvite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefDatabaseJitInviteAccept =
  os.postV1ProjectsRefDatabaseJitInviteAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsRefDatabaseJitInviteInviteId =
  os.deleteV1ProjectsRefDatabaseJitInviteInviteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsRefDatabaseJitUserId = os.deleteV1ProjectsRefDatabaseJitUserId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefDatabaseOpenapi = os.getV1ProjectsRefDatabaseOpenapi.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefFunctions = os.getV1ProjectsRefFunctions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefFunctions = os.postV1ProjectsRefFunctions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ProjectsRefFunctions = os.putV1ProjectsRefFunctions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ProjectsRefFunctions = os.deleteV1ProjectsRefFunctions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefFunctionsDeploy = os.postV1ProjectsRefFunctionsDeploy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefFunctionsFunctionSlug =
  os.getV1ProjectsRefFunctionsFunctionSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsRefFunctionsFunctionSlug =
  os.deleteV1ProjectsRefFunctionsFunctionSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ProjectsRefFunctionsFunctionSlug =
  os.patchV1ProjectsRefFunctionsFunctionSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefFunctionsFunctionSlugBody =
  os.getV1ProjectsRefFunctionsFunctionSlugBody.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefStorageBuckets = os.getV1ProjectsRefStorageBuckets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefConfigDisk = os.getV1ProjectsRefConfigDisk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefConfigDisk = os.postV1ProjectsRefConfigDisk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefConfigDiskUtil = os.getV1ProjectsRefConfigDiskUtil.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefConfigDiskAutoscale = os.getV1ProjectsRefConfigDiskAutoscale.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefConfigStorage = os.getV1ProjectsRefConfigStorage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProjectsRefConfigStorage = os.patchV1ProjectsRefConfigStorage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsRefConfigDatabasePgbouncer =
  os.getV1ProjectsRefConfigDatabasePgbouncer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefConfigDatabasePooler = os.getV1ProjectsRefConfigDatabasePooler.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProjectsRefConfigDatabasePooler =
  os.patchV1ProjectsRefConfigDatabasePooler.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefConfigDatabasePostgres =
  os.getV1ProjectsRefConfigDatabasePostgres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ProjectsRefConfigDatabasePostgres =
  os.putV1ProjectsRefConfigDatabasePostgres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ProjectsRefConfigDatabasePostgres =
  os.patchV1ProjectsRefConfigDatabasePostgres.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefConfigRealtime = os.getV1ProjectsRefConfigRealtime.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1ProjectsRefConfigRealtime = os.patchV1ProjectsRefConfigRealtime.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefConfigRealtimeShutdown =
  os.postV1ProjectsRefConfigRealtimeShutdown.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefConfigAuthSsoProviders =
  os.getV1ProjectsRefConfigAuthSsoProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefConfigAuthSsoProviders =
  os.postV1ProjectsRefConfigAuthSsoProviders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefConfigAuthSsoProvidersProviderId =
  os.getV1ProjectsRefConfigAuthSsoProvidersProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ProjectsRefConfigAuthSsoProvidersProviderId =
  os.putV1ProjectsRefConfigAuthSsoProvidersProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ProjectsRefConfigAuthSsoProvidersProviderId =
  os.deleteV1ProjectsRefConfigAuthSsoProvidersProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefDatabaseBackups = os.getV1ProjectsRefDatabaseBackups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ProjectsRefDatabaseBackupsRestorePitr =
  os.postV1ProjectsRefDatabaseBackupsRestorePitr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefDatabaseBackupsRestorePoint =
  os.getV1ProjectsRefDatabaseBackupsRestorePoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefDatabaseBackupsRestorePoint =
  os.postV1ProjectsRefDatabaseBackupsRestorePoint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefDatabaseBackupsRestore =
  os.postV1ProjectsRefDatabaseBackupsRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ProjectsRefDatabaseBackupsSchedule =
  os.getV1ProjectsRefDatabaseBackupsSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1ProjectsRefDatabaseBackupsSchedule =
  os.patchV1ProjectsRefDatabaseBackupsSchedule.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsRefDatabaseBackupsUndo = os.postV1ProjectsRefDatabaseBackupsUndo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1OrganizationsSlugEntitlements = os.getV1OrganizationsSlugEntitlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1OrganizationsSlugMembers = os.getV1OrganizationsSlugMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1OrganizationsSlug = os.getV1OrganizationsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsSlugProjectClaimToken =
  os.getV1OrganizationsSlugProjectClaimToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrganizationsSlugProjectClaimToken =
  os.postV1OrganizationsSlugProjectClaimToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrganizationsSlugProjects = os.getV1OrganizationsSlugProjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
