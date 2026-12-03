import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Name = os.getV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2Name = os.deleteV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2Name = os.patchV2Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2NameLocations = os.getV2NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2NameOperations = os.getV2NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameAbortFunctionUpgrade = os.postV2NameAbortFunctionUpgrade.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2NameCommitFunctionUpgrade = os.postV2NameCommitFunctionUpgrade.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2NameGenerateDownloadUrl = os.postV2NameGenerateDownloadUrl.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2NameRedirectFunctionUpgradeTraffic =
  os.postV2NameRedirectFunctionUpgradeTraffic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameRollbackFunctionUpgradeTraffic =
  os.postV2NameRollbackFunctionUpgradeTraffic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2NameSetupFunctionUpgradeConfig = os.postV2NameSetupFunctionUpgradeConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ParentFunctions = os.getV2ParentFunctions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentFunctions = os.postV2ParentFunctions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ParentFunctionsGenerateUploadUrl =
  os.postV2ParentFunctionsGenerateUploadUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ParentRuntimes = os.getV2ParentRuntimes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ResourceGetIamPolicy = os.getV2ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ResourceSetIamPolicy = os.postV2ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ResourceTestIamPermissions = os.postV2ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
