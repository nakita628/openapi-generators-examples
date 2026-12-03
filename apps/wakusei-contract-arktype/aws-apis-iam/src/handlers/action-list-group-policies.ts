import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListGroupPolicies = os.getActionListGroupPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListGroupPolicies = os.postActionListGroupPolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
