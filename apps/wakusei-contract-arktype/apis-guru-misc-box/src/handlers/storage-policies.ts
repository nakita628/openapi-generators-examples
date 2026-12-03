import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStoragePolicies = os.getStoragePolicies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoragePoliciesStoragePolicyId = os.getStoragePoliciesStoragePolicyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
