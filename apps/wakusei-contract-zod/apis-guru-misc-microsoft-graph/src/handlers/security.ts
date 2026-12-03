import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSecurity = os.getSecurity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSecurity = os.patchSecurity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityAlerts = os.getSecurityAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityAlerts = os.postSecurityAlerts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityAlertsCount = os.getSecurityAlertsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityAlertsAlertId = os.getSecurityAlertsAlertId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSecurityAlertsAlertId = os.patchSecurityAlertsAlertId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityAlertsV2 = os.getSecurityAlertsV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityAlertsV2 = os.postSecurityAlertsV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityAlertsV2Count = os.getSecurityAlertsV2Count.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityAlertsV2AlertId = os.getSecurityAlertsV2AlertId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSecurityAlertsV2AlertId = os.deleteSecurityAlertsV2AlertId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSecurityAlertsV2AlertId = os.patchSecurityAlertsV2AlertId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityAttackSimulation = os.getSecurityAttackSimulation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSecurityAttackSimulation = os.deleteSecurityAttackSimulation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSecurityAttackSimulation = os.patchSecurityAttackSimulation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityAttackSimulationSimulationAutomations =
  os.getSecurityAttackSimulationSimulationAutomations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityAttackSimulationSimulationAutomations =
  os.postSecurityAttackSimulationSimulationAutomations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityAttackSimulationSimulationAutomationsCount =
  os.getSecurityAttackSimulationSimulationAutomationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityAttackSimulationSimulationAutomationsSimulationAutomationId =
  os.getSecurityAttackSimulationSimulationAutomationsSimulationAutomationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationId =
  os.deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationId =
  os.patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns =
  os.getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns =
  os.postSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRuns.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsCount =
  os.getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId =
  os.getSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId =
  os.deleteSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId =
  os.patchSecurityAttackSimulationSimulationAutomationsSimulationAutomationIdRunsSimulationAutomationRunId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityAttackSimulationSimulations =
  os.getSecurityAttackSimulationSimulations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityAttackSimulationSimulations =
  os.postSecurityAttackSimulationSimulations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityAttackSimulationSimulationsCount =
  os.getSecurityAttackSimulationSimulationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityAttackSimulationSimulationsSimulationId =
  os.getSecurityAttackSimulationSimulationsSimulationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityAttackSimulationSimulationsSimulationId =
  os.deleteSecurityAttackSimulationSimulationsSimulationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSecurityAttackSimulationSimulationsSimulationId =
  os.patchSecurityAttackSimulationSimulationsSimulationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCases = os.getSecurityCases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityCases = os.deleteSecurityCases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSecurityCases = os.patchSecurityCases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCasesEdiscoveryCases = os.getSecurityCasesEdiscoveryCases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSecurityCasesEdiscoveryCases = os.postSecurityCasesEdiscoveryCases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityCasesEdiscoveryCasesCount = os.getSecurityCasesEdiscoveryCasesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodians.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityApplyHold =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityApplyHold.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityRemoveHold =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansMicrosoftGraphSecurityRemoveHold.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdLastIndexOperation =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdLastIndexOperation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityActivate =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityActivate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityApplyHold =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityApplyHold.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRelease =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRelease.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRemoveHold =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityRemoveHold.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityUpdateIndex =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdMicrosoftGraphSecurityUpdateIndex.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceIdSite =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdSiteSourcesSiteSourceIdSite.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceIdGroup =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUnifiedGroupSourcesUnifiedGroupSourceIdGroup.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdCustodiansEdiscoveryCustodianIdUserSourcesUserSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityClose =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityClose.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityReopen =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdMicrosoftGraphSecurityReopen.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityApplyHold =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityApplyHold.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityRemoveHold =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesMicrosoftGraphSecurityRemoveHold.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdDataSource.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdLastIndexOperation =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdLastIndexOperation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityApplyHold =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityApplyHold.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRelease =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRelease.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRemoveHold =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityRemoveHold.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityUpdateIndex =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdNoncustodialDataSourcesEdiscoveryNoncustodialDataSourceIdMicrosoftGraphSecurityUpdateIndex.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdOperationsCaseOperationId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdMicrosoftGraphSecurityAddToReviewSet =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdMicrosoftGraphSecurityAddToReviewSet.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueries.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryIdMicrosoftGraphSecurityApplyTags =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdReviewSetsEdiscoveryReviewSetIdQueriesEdiscoveryReviewSetQueryIdMicrosoftGraphSecurityApplyTags.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAddToReviewSetOperation =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAddToReviewSetOperation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdAdditionalSourcesDataSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSources =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesDataSourceId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdCustodianSourcesDataSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdLastEstimateStatisticsOperation =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdLastEstimateStatisticsOperation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityEstimateStatistics =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityEstimateStatistics.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityPurgeData =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdMicrosoftGraphSecurityPurgeData.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSources =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSources.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesEdiscoveryNoncustodialDataSourceId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSearchesEdiscoverySearchIdNoncustodialSourcesEdiscoveryNoncustodialDataSourceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettingsMicrosoftGraphSecurityResetToDefault =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdSettingsMicrosoftGraphSecurityResetToDefault.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags =
  os.postSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsMicrosoftGraphSecurityAsHierarchy =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsMicrosoftGraphSecurityAsHierarchy.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId =
  os.deleteSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId =
  os.patchSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTags =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTags.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsCount =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsEdiscoveryReviewTagId1 =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdChildTagsEdiscoveryReviewTagId1.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdParent =
  os.getSecurityCasesEdiscoveryCasesEdiscoveryCaseIdTagsEdiscoveryReviewTagIdParent.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecurityIncidents = os.getSecurityIncidents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityIncidents = os.postSecurityIncidents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityIncidentsCount = os.getSecurityIncidentsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityIncidentsIncidentId = os.getSecurityIncidentsIncidentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSecurityIncidentsIncidentId = os.deleteSecurityIncidentsIncidentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSecurityIncidentsIncidentId = os.patchSecurityIncidentsIncidentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityIncidentsIncidentIdAlerts = os.getSecurityIncidentsIncidentIdAlerts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecurityIncidentsIncidentIdAlertsCount =
  os.getSecurityIncidentsIncidentIdAlertsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecurityIncidentsIncidentIdAlertsAlertId =
  os.getSecurityIncidentsIncidentIdAlertsAlertId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecurityMicrosoftGraphSecurityRunHuntingQuery =
  os.postSecurityMicrosoftGraphSecurityRunHuntingQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecuritySecureScoreControlProfiles =
  os.getSecuritySecureScoreControlProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecuritySecureScoreControlProfiles =
  os.postSecuritySecureScoreControlProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecuritySecureScoreControlProfilesCount =
  os.getSecuritySecureScoreControlProfilesCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecuritySecureScoreControlProfilesSecureScoreControlProfileId =
  os.getSecuritySecureScoreControlProfilesSecureScoreControlProfileId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteSecuritySecureScoreControlProfilesSecureScoreControlProfileId =
  os.deleteSecuritySecureScoreControlProfilesSecureScoreControlProfileId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchSecuritySecureScoreControlProfilesSecureScoreControlProfileId =
  os.patchSecuritySecureScoreControlProfilesSecureScoreControlProfileId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSecuritySecureScores = os.getSecuritySecureScores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecuritySecureScores = os.postSecuritySecureScores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecuritySecureScoresCount = os.getSecuritySecureScoresCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSecuritySecureScoresSecureScoreId = os.getSecuritySecureScoresSecureScoreId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSecuritySecureScoresSecureScoreId =
  os.deleteSecuritySecureScoresSecureScoreId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSecuritySecureScoresSecureScoreId =
  os.patchSecuritySecureScoresSecureScoreId.handler(async ({ input }) => { throw new Error('Not implemented') })
