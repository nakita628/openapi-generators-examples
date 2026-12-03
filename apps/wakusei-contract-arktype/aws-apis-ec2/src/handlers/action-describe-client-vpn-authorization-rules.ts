import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClientVpnAuthorizationRules =
  os.getActionDescribeClientVpnAuthorizationRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeClientVpnAuthorizationRules =
  os.postActionDescribeClientVpnAuthorizationRules.handler(async ({ input }) => { throw new Error('Not implemented') })
