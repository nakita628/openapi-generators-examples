import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifySecurityGroupRules = os.getActionModifySecurityGroupRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifySecurityGroupRules = os.postActionModifySecurityGroupRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
