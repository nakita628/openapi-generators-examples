import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTimeLocations = os.getTimeLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTimeLocations = os.postTimeLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimeLocationsId = os.getTimeLocationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
