import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomPolicy = os.getCustomPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCustomPolicy = os.postCustomPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomPolicyCustomPolicyId = os.getCustomPolicyCustomPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCustomPolicyCustomPolicyId = os.putCustomPolicyCustomPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
