import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrg = os.getOrg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrg = os.patchOrg.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgAgents = os.getOrgAgents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgAgentsAgentId = os.getOrgAgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrgAgentsAgentId = os.deleteOrgAgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrgAgentsAgentId = os.patchOrgAgentsAgentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrgAgentsAgentIdUpdate = os.postOrgAgentsAgentIdUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgAssets = os.getOrgAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrgAssetsBulkClearTags = os.postOrgAssetsBulkClearTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchOrgAssetsBulkTags = os.patchOrgAssetsBulkTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgAssetsTopHwCsv = os.getOrgAssetsTopHwCsv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgAssetsTopOsCsv = os.getOrgAssetsTopOsCsv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgAssetsTopTagsCsv = os.getOrgAssetsTopTagsCsv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgAssetsTopTypesCsv = os.getOrgAssetsTopTypesCsv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgAssetsAssetId = os.getOrgAssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrgAssetsAssetId = os.deleteOrgAssetsAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrgAssetsAssetIdComments = os.patchOrgAssetsAssetIdComments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchOrgAssetsAssetIdTags = os.patchOrgAssetsAssetIdTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgKey = os.getOrgKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrgKey = os.deleteOrgKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrgKeyRotate = os.patchOrgKeyRotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgServices = os.getOrgServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgServicesSubnetStatsCsv = os.getOrgServicesSubnetStatsCsv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgServicesTopProductsCsv = os.getOrgServicesTopProductsCsv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgServicesTopProtocolsCsv = os.getOrgServicesTopProtocolsCsv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgServicesTopTcpCsv = os.getOrgServicesTopTcpCsv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgServicesTopUdpCsv = os.getOrgServicesTopUdpCsv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgServicesServiceId = os.getOrgServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrgServicesServiceId = os.deleteOrgServicesServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOrgSites = os.getOrgSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrgSites = os.putOrgSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgSitesSiteId = os.getOrgSitesSiteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrgSitesSiteId = os.deleteOrgSitesSiteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrgSitesSiteId = os.patchOrgSitesSiteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrgSitesSiteIdImport = os.putOrgSitesSiteIdImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOrgSitesSiteIdImportNessus = os.putOrgSitesSiteIdImportNessus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putOrgSitesSiteIdScan = os.putOrgSitesSiteIdScan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgTasks = os.getOrgTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgTasksTaskId = os.getOrgTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchOrgTasksTaskId = os.patchOrgTasksTaskId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgTasksTaskIdChanges = os.getOrgTasksTaskIdChanges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgTasksTaskIdData = os.getOrgTasksTaskIdData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrgTasksTaskIdHide = os.postOrgTasksTaskIdHide.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgTasksTaskIdLog = os.getOrgTasksTaskIdLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOrgTasksTaskIdStop = os.postOrgTasksTaskIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgWireless = os.getOrgWireless.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOrgWirelessWirelessId = os.getOrgWirelessWirelessId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOrgWirelessWirelessId = os.deleteOrgWirelessWirelessId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
