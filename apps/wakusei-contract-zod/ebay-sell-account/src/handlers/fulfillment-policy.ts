import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFulfillmentPolicy = os.getFulfillmentPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFulfillmentPolicy = os.postFulfillmentPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFulfillmentPolicyGetByPolicyName = os.getFulfillmentPolicyGetByPolicyName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFulfillmentPolicyFulfillmentPolicyId =
  os.getFulfillmentPolicyFulfillmentPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFulfillmentPolicyFulfillmentPolicyId =
  os.putFulfillmentPolicyFulfillmentPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFulfillmentPolicyFulfillmentPolicyId =
  os.deleteFulfillmentPolicyFulfillmentPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
