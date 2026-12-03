import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPrivateWirelessGateways = os.getPrivateWirelessGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPrivateWirelessGateways = os.postPrivateWirelessGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPrivateWirelessGatewaysId = os.getPrivateWirelessGatewaysId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deletePrivateWirelessGatewaysId = os.deletePrivateWirelessGatewaysId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
