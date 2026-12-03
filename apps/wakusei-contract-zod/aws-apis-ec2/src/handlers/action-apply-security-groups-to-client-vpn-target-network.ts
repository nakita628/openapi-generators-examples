import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionApplySecurityGroupsToClientVpnTargetNetwork =
  os.getActionApplySecurityGroupsToClientVpnTargetNetwork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionApplySecurityGroupsToClientVpnTargetNetwork =
  os.postActionApplySecurityGroupsToClientVpnTargetNetwork.handler(async ({ input }) => { throw new Error('Not implemented') })
