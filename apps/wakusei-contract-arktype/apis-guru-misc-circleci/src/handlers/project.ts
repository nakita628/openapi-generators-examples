import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjectUsernameProject = os.getProjectUsernameProject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProjectUsernameProject = os.postProjectUsernameProject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProjectUsernameProjectBuildCache =
  os.deleteProjectUsernameProjectBuildCache.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectUsernameProjectCheckoutKey = os.getProjectUsernameProjectCheckoutKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProjectUsernameProjectCheckoutKey =
  os.postProjectUsernameProjectCheckoutKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectUsernameProjectCheckoutKeyFingerprint =
  os.getProjectUsernameProjectCheckoutKeyFingerprint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProjectUsernameProjectCheckoutKeyFingerprint =
  os.deleteProjectUsernameProjectCheckoutKeyFingerprint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectUsernameProjectEnvvar = os.getProjectUsernameProjectEnvvar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProjectUsernameProjectEnvvar = os.postProjectUsernameProjectEnvvar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectUsernameProjectEnvvarName = os.getProjectUsernameProjectEnvvarName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProjectUsernameProjectEnvvarName =
  os.deleteProjectUsernameProjectEnvvarName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectUsernameProjectSshKey = os.postProjectUsernameProjectSshKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProjectUsernameProjectTreeBranch = os.postProjectUsernameProjectTreeBranch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectUsernameProjectBuildNum = os.getProjectUsernameProjectBuildNum.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectUsernameProjectBuildNumArtifacts =
  os.getProjectUsernameProjectBuildNumArtifacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectUsernameProjectBuildNumCancel =
  os.postProjectUsernameProjectBuildNumCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectUsernameProjectBuildNumRetry =
  os.postProjectUsernameProjectBuildNumRetry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectUsernameProjectBuildNumTests =
  os.getProjectUsernameProjectBuildNumTests.handler(async ({ input }) => { throw new Error('Not implemented') })
