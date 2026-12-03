import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGithubAppConnectedRepositories = os.getGithubAppConnectedRepositories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGithubAppGhesConfig = os.getGithubAppGhesConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGithubAppGhesDiscover = os.getGithubAppGhesDiscover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGithubAppGhesAssign = os.postGithubAppGhesAssign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGithubAppGhesAssignWorkspaceIdInstallationId =
  os.deleteGithubAppGhesAssignWorkspaceIdInstallationId.handler(async ({ input }) => { throw new Error('Not implemented') })
