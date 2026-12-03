import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBuildSources = os.getBuildSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBuildSources = os.postBuildSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBuildSourcesBuildSourceId = os.getBuildSourcesBuildSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBuildSourcesBuildSourceId = os.deleteBuildSourcesBuildSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchBuildSourcesBuildSourceId = os.patchBuildSourcesBuildSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBuildSourcesBuildSourceIdBuilds = os.getBuildSourcesBuildSourceIdBuilds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBuildSourcesBuildSourceIdBuilds = os.postBuildSourcesBuildSourceIdBuilds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBuildSourcesBuildSourceIdBuildsBuildId =
  os.getBuildSourcesBuildSourceIdBuildsBuildId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBuildSourcesBuildSourceIdEnvVars = os.getBuildSourcesBuildSourceIdEnvVars.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBuildSourcesBuildSourceIdEnvVars = os.putBuildSourcesBuildSourceIdEnvVars.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBuildSourcesBuildSourceIdEnvVarsEnvVarKey =
  os.getBuildSourcesBuildSourceIdEnvVarsEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBuildSourcesBuildSourceIdEnvVarsEnvVarKey =
  os.putBuildSourcesBuildSourceIdEnvVarsEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKey =
  os.deleteBuildSourcesBuildSourceIdEnvVarsEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBuildSourcesBuildSourceIdSecretFiles =
  os.getBuildSourcesBuildSourceIdSecretFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBuildSourcesBuildSourceIdSecretFiles =
  os.putBuildSourcesBuildSourceIdSecretFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBuildSourcesBuildSourceIdSecretFilesEnvVarKey =
  os.getBuildSourcesBuildSourceIdSecretFilesEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBuildSourcesBuildSourceIdSecretFilesEnvVarKey =
  os.putBuildSourcesBuildSourceIdSecretFilesEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKey =
  os.deleteBuildSourcesBuildSourceIdSecretFilesEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBuildSourcesBuildSourceIdEnvGroupsEnvGroupId =
  os.postBuildSourcesBuildSourceIdEnvGroupsEnvGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupId =
  os.deleteBuildSourcesBuildSourceIdEnvGroupsEnvGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
