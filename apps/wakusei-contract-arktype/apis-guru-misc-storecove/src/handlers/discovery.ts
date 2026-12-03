import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDiscoveryExists = os.postDiscoveryExists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoveryIdentifiers = os.getDiscoveryIdentifiers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDiscoveryReceives = os.postDiscoveryReceives.handler(async ({ input }) => { throw new Error('Not implemented') })
