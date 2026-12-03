import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTruckDirectionsOutputFormat = os.getTruckDirectionsOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTruckDirectionsOutputFormat = os.postTruckDirectionsOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTruckDistanceOutputFormat = os.getTruckDistanceOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTruckDistanceOutputFormat = os.postTruckDistanceOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTruckDistanceBetweenPairsOutputFormat =
  os.getTruckDistanceBetweenPairsOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTruckDistanceBetweenPairsOutputFormat =
  os.postTruckDistanceBetweenPairsOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTruckOptimalDirectionsOutputFormat =
  os.getTruckOptimalDirectionsOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTruckOptimalDirectionsOutputFormat =
  os.postTruckOptimalDirectionsOutputFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTruckOptimalRouteOutputFormat = os.getTruckOptimalRouteOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTruckOptimalRouteOutputFormat = os.postTruckOptimalRouteOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTruckRouteOutputFormat = os.getTruckRouteOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTruckRouteOutputFormat = os.postTruckRouteOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
