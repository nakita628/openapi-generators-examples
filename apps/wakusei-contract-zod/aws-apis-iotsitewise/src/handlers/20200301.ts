import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get20200301Gateways = os.get20200301Gateways.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post20200301Gateways = os.post20200301Gateways.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get20200301GatewaysGatewayId = os.get20200301GatewaysGatewayId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const put20200301GatewaysGatewayId = os.put20200301GatewaysGatewayId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const delete20200301GatewaysGatewayId = os.delete20200301GatewaysGatewayId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get20200301GatewaysGatewayIdCapabilityCapabilityNamespace =
  os.get20200301GatewaysGatewayIdCapabilityCapabilityNamespace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post20200301GatewaysGatewayIdCapability =
  os.post20200301GatewaysGatewayIdCapability.handler(async ({ input }) => { throw new Error('Not implemented') })
