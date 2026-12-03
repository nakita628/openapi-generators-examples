import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Organizations = os.postV1Organizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1InstanceReportStatus = os.postV1InstanceReportStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Name = os.postV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1Name = os.putV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameAttributes = os.postV1NameAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameCertificate = os.getV1NameCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameCsr = os.getV1NameCsr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1NameData = os.deleteV1NameData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameDeployments = os.getV1NameDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameDeployments = os.postV1NameDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1NameDeployments = os.deleteV1NameDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameDeploymentsGenerateDeployChangeReport =
  os.postV1NameDeploymentsGenerateDeployChangeReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameDeploymentsGenerateUndeployChangeReport =
  os.postV1NameDeploymentsGenerateUndeployChangeReport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameActivate = os.postV1NameActivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameAdjust = os.postV1NameAdjust.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCredit = os.postV1NameCredit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameExpire = os.postV1NameExpire.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameGenerateDownloadUrl = os.postV1NameGenerateDownloadUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1NameGetProjectMapping = os.getV1NameGetProjectMapping.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameGetSyncAuthorization = os.postV1NameGetSyncAuthorization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1NameListRevisions = os.getV1NameListRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameSetSyncAuthorization = os.postV1NameSetSyncAuthorization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrgenvSecurityStatsQueryTabularStats =
  os.postV1OrgenvSecurityStatsQueryTabularStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrgenvSecurityStatsQueryTimeSeriesStats =
  os.postV1OrgenvSecurityStatsQueryTimeSeriesStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrgSetAddons = os.postV1OrgSetAddons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Parent = os.getV1Parent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentAliases = os.postV1ParentAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAnalyticsDatastores = os.getV1ParentAnalyticsDatastores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentAnalyticsDatastores = os.postV1ParentAnalyticsDatastores.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentAnalyticsDatastoresTest = os.postV1ParentAnalyticsDatastoresTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentAnalyticsExports = os.getV1ParentAnalyticsExports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentAnalyticsExports = os.postV1ParentAnalyticsExports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentApicategories = os.getV1ParentApicategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentApicategories = os.postV1ParentApicategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentApiproducts = os.getV1ParentApiproducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentApiproducts = os.postV1ParentApiproducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentApis = os.getV1ParentApis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentApis = os.postV1ParentApis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentApps = os.getV1ParentApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentApps = os.postV1ParentApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentArchiveDeployments = os.getV1ParentArchiveDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentArchiveDeployments = os.postV1ParentArchiveDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentArchiveDeploymentsGenerateUploadUrl =
  os.postV1ParentArchiveDeploymentsGenerateUploadUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAttachments = os.getV1ParentAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentAttachments = os.postV1ParentAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAttributes = os.getV1ParentAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentAttributes = os.postV1ParentAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentCanaryevaluations = os.postV1ParentCanaryevaluations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentDatacollectors = os.getV1ParentDatacollectors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentDatacollectors = os.postV1ParentDatacollectors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentDebugsessions = os.getV1ParentDebugsessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDebugsessions = os.postV1ParentDebugsessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentDeployments = os.getV1ParentDeployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDevelopers = os.getV1ParentDevelopers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDevelopers = os.postV1ParentDevelopers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentEndpointAttachments = os.getV1ParentEndpointAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentEndpointAttachments = os.postV1ParentEndpointAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentEntries = os.getV1ParentEntries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentEntries = os.postV1ParentEntries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentEnvgroups = os.getV1ParentEnvgroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentEnvgroups = os.postV1ParentEnvgroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentEnvironments = os.postV1ParentEnvironments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentHostQueries = os.getV1ParentHostQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentHostQueries = os.postV1ParentHostQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentHostSecurityReports = os.getV1ParentHostSecurityReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentHostSecurityReports = os.postV1ParentHostSecurityReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentInstances = os.getV1ParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentInstances = os.postV1ParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentKeys = os.postV1ParentKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentKeysCreate = os.postV1ParentKeysCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentKeystores = os.postV1ParentKeystores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentKeyvaluemaps = os.postV1ParentKeyvaluemaps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentNatAddresses = os.getV1ParentNatAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentNatAddresses = os.postV1ParentNatAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentOverrides = os.getV1ParentOverrides.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentOverrides = os.postV1ParentOverrides.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentQueries = os.getV1ParentQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentQueries = os.postV1ParentQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentRateplans = os.getV1ParentRateplans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentRateplans = os.postV1ParentRateplans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentReferences = os.postV1ParentReferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentReports = os.getV1ParentReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentReports = os.postV1ParentReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentResourcefiles = os.getV1ParentResourcefiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentResourcefiles = os.postV1ParentResourcefiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentResourcefilesType = os.getV1ParentResourcefilesType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentResourcefilesTypeName = os.getV1ParentResourcefilesTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ParentResourcefilesTypeName = os.putV1ParentResourcefilesTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ParentResourcefilesTypeName = os.deleteV1ParentResourcefilesTypeName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentSecurityIncidents = os.getV1ParentSecurityIncidents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentSecurityProfiles = os.getV1ParentSecurityProfiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentSecurityReports = os.getV1ParentSecurityReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentSecurityReports = os.postV1ParentSecurityReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentSharedflows = os.getV1ParentSharedflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentSharedflows = os.postV1ParentSharedflows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentSubscriptions = os.getV1ParentSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentSubscriptions = os.postV1ParentSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentTargetservers = os.postV1ParentTargetservers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentSubscribe = os.postV1ParentSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentUnsubscribe = os.postV1ParentUnsubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProfileEnvironmentComputeEnvironmentScores =
  os.postV1ProfileEnvironmentComputeEnvironmentScores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectProvisionOrganization = os.postV1ProjectProvisionOrganization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ResourceGetIamPolicy = os.getV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
