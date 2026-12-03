import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLocations = os.getLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLocationsId = os.getLocationsId.handler(async ({ input }) => { throw new Error('Not implemented') })
