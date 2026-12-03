import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiPolicyEngineEvaluate = os.postApiPolicyEngineEvaluate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPolicyEnginePolicies = os.getApiPolicyEnginePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPolicyEnginePoliciesId = os.getApiPolicyEnginePoliciesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiPolicyEnginePoliciesId = os.postApiPolicyEnginePoliciesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApiPolicyEnginePoliciesId = os.putApiPolicyEnginePoliciesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiPolicyEnginePoliciesId = os.deleteApiPolicyEnginePoliciesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
