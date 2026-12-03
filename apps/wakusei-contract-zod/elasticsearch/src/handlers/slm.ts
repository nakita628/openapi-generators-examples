import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSlmPolicyPolicyId = os.getSlmPolicyPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSlmPolicyPolicyId = os.putSlmPolicyPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSlmPolicyPolicyId = os.deleteSlmPolicyPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSlmPolicyPolicyIdExecute = os.putSlmPolicyPolicyIdExecute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSlmExecuteRetention = os.postSlmExecuteRetention.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSlmPolicy = os.getSlmPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSlmStats = os.getSlmStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSlmStatus = os.getSlmStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSlmStart = os.postSlmStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSlmStop = os.postSlmStop.handler(async ({ input }) => { throw new Error('Not implemented') })
