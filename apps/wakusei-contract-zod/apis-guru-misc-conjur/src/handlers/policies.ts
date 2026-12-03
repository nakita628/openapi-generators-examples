import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPoliciesAccountPolicyIdentifier = os.postPoliciesAccountPolicyIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putPoliciesAccountPolicyIdentifier = os.putPoliciesAccountPolicyIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPoliciesAccountPolicyIdentifier = os.patchPoliciesAccountPolicyIdentifier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
