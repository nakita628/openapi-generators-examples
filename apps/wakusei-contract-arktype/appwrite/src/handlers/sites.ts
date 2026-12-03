import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSites = os.getSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSites = os.postSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesFrameworks = os.getSitesFrameworks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesSpecifications = os.getSitesSpecifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesSiteId = os.getSitesSiteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSitesSiteId = os.putSitesSiteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSitesSiteId = os.deleteSitesSiteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSitesSiteIdDeployment = os.patchSitesSiteIdDeployment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSitesSiteIdDeployments = os.getSitesSiteIdDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSitesSiteIdDeployments = os.postSitesSiteIdDeployments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSitesSiteIdDeploymentsDuplicate = os.postSitesSiteIdDeploymentsDuplicate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSitesSiteIdDeploymentsTemplate = os.postSitesSiteIdDeploymentsTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSitesSiteIdDeploymentsVcs = os.postSitesSiteIdDeploymentsVcs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSitesSiteIdDeploymentsDeploymentId =
  os.getSitesSiteIdDeploymentsDeploymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSitesSiteIdDeploymentsDeploymentId =
  os.deleteSitesSiteIdDeploymentsDeploymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesSiteIdDeploymentsDeploymentIdDownload =
  os.getSitesSiteIdDeploymentsDeploymentIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSitesSiteIdDeploymentsDeploymentIdStatus =
  os.patchSitesSiteIdDeploymentsDeploymentIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesSiteIdLogs = os.getSitesSiteIdLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesSiteIdLogsLogId = os.getSitesSiteIdLogsLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSitesSiteIdLogsLogId = os.deleteSitesSiteIdLogsLogId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSitesSiteIdVariables = os.getSitesSiteIdVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSitesSiteIdVariables = os.postSitesSiteIdVariables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSitesSiteIdVariablesVariableId = os.getSitesSiteIdVariablesVariableId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSitesSiteIdVariablesVariableId = os.putSitesSiteIdVariablesVariableId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSitesSiteIdVariablesVariableId = os.deleteSitesSiteIdVariablesVariableId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
