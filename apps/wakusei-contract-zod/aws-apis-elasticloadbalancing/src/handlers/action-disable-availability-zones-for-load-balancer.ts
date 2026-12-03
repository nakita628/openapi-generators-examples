import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableAvailabilityZonesForLoadBalancer =
  os.getActionDisableAvailabilityZonesForLoadBalancer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisableAvailabilityZonesForLoadBalancer =
  os.postActionDisableAvailabilityZonesForLoadBalancer.handler(async ({ input }) => { throw new Error('Not implemented') })
