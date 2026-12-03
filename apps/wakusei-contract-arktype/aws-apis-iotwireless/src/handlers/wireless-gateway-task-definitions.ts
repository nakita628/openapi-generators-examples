import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWirelessGatewayTaskDefinitions = os.getWirelessGatewayTaskDefinitions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWirelessGatewayTaskDefinitions = os.postWirelessGatewayTaskDefinitions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWirelessGatewayTaskDefinitionsId = os.getWirelessGatewayTaskDefinitionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWirelessGatewayTaskDefinitionsId =
  os.deleteWirelessGatewayTaskDefinitionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
