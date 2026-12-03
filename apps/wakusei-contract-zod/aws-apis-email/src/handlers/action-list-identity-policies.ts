import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListIdentityPolicies = os.getActionListIdentityPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListIdentityPolicies = os.postActionListIdentityPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
