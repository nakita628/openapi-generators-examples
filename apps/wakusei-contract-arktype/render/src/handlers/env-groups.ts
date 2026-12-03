import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEnvGroups = os.getEnvGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnvGroups = os.postEnvGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnvGroupsEnvGroupId = os.getEnvGroupsEnvGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEnvGroupsEnvGroupId = os.deleteEnvGroupsEnvGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchEnvGroupsEnvGroupId = os.patchEnvGroupsEnvGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEnvGroupsEnvGroupIdServicesServiceId =
  os.postEnvGroupsEnvGroupIdServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEnvGroupsEnvGroupIdServicesServiceId =
  os.deleteEnvGroupsEnvGroupIdServicesServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnvGroupsEnvGroupIdEnvVarsEnvVarKey =
  os.getEnvGroupsEnvGroupIdEnvVarsEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEnvGroupsEnvGroupIdEnvVarsEnvVarKey =
  os.putEnvGroupsEnvGroupIdEnvVarsEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKey =
  os.deleteEnvGroupsEnvGroupIdEnvVarsEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEnvGroupsEnvGroupIdSecretFilesEnvVarKey =
  os.getEnvGroupsEnvGroupIdSecretFilesEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEnvGroupsEnvGroupIdSecretFilesEnvVarKey =
  os.putEnvGroupsEnvGroupIdSecretFilesEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKey =
  os.deleteEnvGroupsEnvGroupIdSecretFilesEnvVarKey.handler(async ({ input }) => { throw new Error('Not implemented') })
