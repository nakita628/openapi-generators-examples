import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccessPolicies = os.getAccessPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAccessPolicies = os.postAccessPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAccessPoliciesAccessPolicyId = os.getAccessPoliciesAccessPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAccessPoliciesAccessPolicyId = os.putAccessPoliciesAccessPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAccessPoliciesAccessPolicyId = os.deleteAccessPoliciesAccessPolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
