import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIlmPolicyPolicy = os.getIlmPolicyPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIlmPolicyPolicy = os.putIlmPolicyPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIlmPolicyPolicy = os.deleteIlmPolicyPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIlmPolicy = os.getIlmPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIlmStatus = os.getIlmStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIlmMigrateToDataTiers = os.postIlmMigrateToDataTiers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIlmMoveIndex = os.postIlmMoveIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIlmStart = os.postIlmStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIlmStop = os.postIlmStop.handler(async ({ input }) => { throw new Error('Not implemented') })
