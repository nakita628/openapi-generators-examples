import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetalGatewaysId = os.getMetalGatewaysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMetalGatewaysId = os.deleteMetalGatewaysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetalGatewaysIdBgpDynamicNeighbors =
  os.getMetalGatewaysIdBgpDynamicNeighbors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetalGatewaysIdBgpDynamicNeighbors =
  os.postMetalGatewaysIdBgpDynamicNeighbors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetalGatewaysIdIps = os.getMetalGatewaysIdIps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMetalGatewaysIdIps = os.postMetalGatewaysIdIps.handler(async ({ input }) => { throw new Error('Not implemented') })
