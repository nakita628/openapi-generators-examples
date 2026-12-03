import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNetworks = os.getNetworks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNetworksId = os.getNetworksId.handler(async ({ input }) => { throw new Error('Not implemented') })
