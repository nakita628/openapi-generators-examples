import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMapMarkers = os.getMapMarkers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMapReverseGeocode = os.getMapReverseGeocode.handler(async ({ input }) => { throw new Error('Not implemented') })
