import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrafficCountsSegmentId = os.getTrafficCountsSegmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTrafficRoadsNearestLatitudeLongitude =
  os.getTrafficRoadsNearestLatitudeLongitude.handler(async ({ input }) => { throw new Error('Not implemented') })
