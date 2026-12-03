import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListAttachedGroupPolicies = os.getActionListAttachedGroupPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListAttachedGroupPolicies = os.postActionListAttachedGroupPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
