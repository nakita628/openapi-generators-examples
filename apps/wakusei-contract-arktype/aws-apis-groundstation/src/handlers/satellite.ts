import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSatelliteSatelliteId = os.getSatelliteSatelliteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSatellite = os.getSatellite.handler(async ({ input }) => { throw new Error('Not implemented') })
