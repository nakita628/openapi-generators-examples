import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionApplySecurityGroupsToLoadBalancer =
  os.getActionApplySecurityGroupsToLoadBalancer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionApplySecurityGroupsToLoadBalancer =
  os.postActionApplySecurityGroupsToLoadBalancer.handler(async ({ input }) => { throw new Error('Not implemented') })
