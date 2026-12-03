import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPolicies = os.getPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPolicies = os.postPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPoliciesPolicyId = os.getPoliciesPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePoliciesPolicyId = os.deletePoliciesPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPoliciesPolicyId = os.patchPoliciesPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
