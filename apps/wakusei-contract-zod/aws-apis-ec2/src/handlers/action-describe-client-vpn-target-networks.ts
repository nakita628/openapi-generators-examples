import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClientVpnTargetNetworks =
  os.getActionDescribeClientVpnTargetNetworks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeClientVpnTargetNetworks =
  os.postActionDescribeClientVpnTargetNetworks.handler(async ({ input }) => { throw new Error('Not implemented') })
