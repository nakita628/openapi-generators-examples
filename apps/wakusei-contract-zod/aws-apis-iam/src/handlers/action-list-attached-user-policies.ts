import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListAttachedUserPolicies = os.getActionListAttachedUserPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListAttachedUserPolicies = os.postActionListAttachedUserPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
