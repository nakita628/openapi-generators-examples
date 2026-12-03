import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPoliciesId = os.getPoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPoliciesId = os.putPoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePoliciesId = os.deletePoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPoliciesId = os.patchPoliciesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPolicies = os.getPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPolicies = os.postPolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
