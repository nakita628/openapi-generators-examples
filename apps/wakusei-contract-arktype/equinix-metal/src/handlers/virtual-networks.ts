import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVirtualNetworksId = os.getVirtualNetworksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVirtualNetworksId = os.deleteVirtualNetworksId.handler(async ({ input }) => { throw new Error('Not implemented') })
