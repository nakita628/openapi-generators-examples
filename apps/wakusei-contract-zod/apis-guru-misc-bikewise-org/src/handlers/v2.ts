import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Incidents = os.getV2Incidents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2IncidentsId = os.getV2IncidentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Locations = os.getV2Locations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LocationsMarkers = os.getV2LocationsMarkers.handler(async ({ input }) => { throw new Error('Not implemented') })
