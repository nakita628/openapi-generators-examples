import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListUserPolicies = os.getActionListUserPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListUserPolicies = os.postActionListUserPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
