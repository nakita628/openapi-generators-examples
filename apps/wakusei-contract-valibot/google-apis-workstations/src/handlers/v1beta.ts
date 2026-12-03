import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1betaName = os.deleteV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1betaName = os.patchV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaNameOperations = os.getV1betaNameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameCancel = os.postV1betaNameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameStart = os.postV1betaNameStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameStop = os.postV1betaNameStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentWorkstationClusters = os.getV1betaParentWorkstationClusters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentWorkstationClusters = os.postV1betaParentWorkstationClusters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentWorkstationConfigs = os.getV1betaParentWorkstationConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentWorkstationConfigs = os.postV1betaParentWorkstationConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentWorkstationConfigsListUsable =
  os.getV1betaParentWorkstationConfigsListUsable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentWorkstations = os.getV1betaParentWorkstations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentWorkstations = os.postV1betaParentWorkstations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentWorkstationsListUsable =
  os.getV1betaParentWorkstationsListUsable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaResourceGetIamPolicy = os.getV1betaResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaResourceSetIamPolicy = os.postV1betaResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaResourceTestIamPermissions = os.postV1betaResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaWorkstationGenerateAccessToken =
  os.postV1betaWorkstationGenerateAccessToken.handler(async ({ input }) => { throw new Error('Not implemented') })
