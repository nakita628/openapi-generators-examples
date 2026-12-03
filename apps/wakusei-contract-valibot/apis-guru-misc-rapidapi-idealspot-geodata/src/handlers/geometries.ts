import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGeometriesGeometry = os.getGeometriesGeometry.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGeometriesRegionsIntersectingLatitudeLongitude =
  os.getGeometriesRegionsIntersectingLatitudeLongitude.handler(async ({ input }) => { throw new Error('Not implemented') })
