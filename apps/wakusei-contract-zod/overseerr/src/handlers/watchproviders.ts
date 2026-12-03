import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWatchprovidersRegions = os.getWatchprovidersRegions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWatchprovidersMovies = os.getWatchprovidersMovies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWatchprovidersTv = os.getWatchprovidersTv.handler(async ({ input }) => { throw new Error('Not implemented') })
