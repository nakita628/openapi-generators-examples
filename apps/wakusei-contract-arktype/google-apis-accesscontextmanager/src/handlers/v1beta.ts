import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaAccessPolicies = os.getV1betaAccessPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaAccessPolicies = os.postV1betaAccessPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1betaName = os.deleteV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1betaName = os.patchV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentAccessLevels = os.getV1betaParentAccessLevels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentAccessLevels = os.postV1betaParentAccessLevels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentServicePerimeters = os.getV1betaParentServicePerimeters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentServicePerimeters = os.postV1betaParentServicePerimeters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
