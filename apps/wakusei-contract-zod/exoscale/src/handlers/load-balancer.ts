import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLoadBalancerIdServiceServiceId = os.getLoadBalancerIdServiceServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putLoadBalancerIdServiceServiceId = os.putLoadBalancerIdServiceServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLoadBalancerIdServiceServiceId = os.deleteLoadBalancerIdServiceServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLoadBalancer = os.getLoadBalancer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLoadBalancer = os.postLoadBalancer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLoadBalancerIdField = os.deleteLoadBalancerIdField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLoadBalancerIdServiceServiceIdField =
  os.deleteLoadBalancerIdServiceServiceIdField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLoadBalancerIdService = os.postLoadBalancerIdService.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLoadBalancerId = os.getLoadBalancerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLoadBalancerId = os.putLoadBalancerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLoadBalancerId = os.deleteLoadBalancerId.handler(async ({ input }) => { throw new Error('Not implemented') })
