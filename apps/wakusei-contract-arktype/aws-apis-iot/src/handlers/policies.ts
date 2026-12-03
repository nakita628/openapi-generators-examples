import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPoliciesPolicyName = os.getPoliciesPolicyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPoliciesPolicyName = os.postPoliciesPolicyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePoliciesPolicyName = os.deletePoliciesPolicyName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoliciesPolicyNameVersion = os.getPoliciesPolicyNameVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPoliciesPolicyNameVersion = os.postPoliciesPolicyNameVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPoliciesPolicyNameVersionPolicyVersionId =
  os.getPoliciesPolicyNameVersionPolicyVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePoliciesPolicyNameVersionPolicyVersionId =
  os.deletePoliciesPolicyNameVersionPolicyVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPoliciesPolicyNameVersionPolicyVersionId =
  os.patchPoliciesPolicyNameVersionPolicyVersionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPolicies = os.getPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
