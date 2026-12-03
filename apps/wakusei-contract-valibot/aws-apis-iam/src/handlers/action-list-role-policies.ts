import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListRolePolicies = os.getActionListRolePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionListRolePolicies = os.postActionListRolePolicies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
