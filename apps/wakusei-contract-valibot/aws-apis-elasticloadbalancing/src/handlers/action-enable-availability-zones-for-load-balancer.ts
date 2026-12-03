import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionEnableAvailabilityZonesForLoadBalancer =
  os.getActionEnableAvailabilityZonesForLoadBalancer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionEnableAvailabilityZonesForLoadBalancer =
  os.postActionEnableAvailabilityZonesForLoadBalancer.handler(async ({ input }) => { throw new Error('Not implemented') })
