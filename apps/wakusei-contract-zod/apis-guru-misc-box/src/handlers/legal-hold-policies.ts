import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLegalHoldPolicies = os.getLegalHoldPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLegalHoldPolicies = os.postLegalHoldPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLegalHoldPoliciesLegalHoldPolicyId =
  os.getLegalHoldPoliciesLegalHoldPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLegalHoldPoliciesLegalHoldPolicyId =
  os.putLegalHoldPoliciesLegalHoldPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLegalHoldPoliciesLegalHoldPolicyId =
  os.deleteLegalHoldPoliciesLegalHoldPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
