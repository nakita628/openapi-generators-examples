import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOccupancyBikePointsIds = os.getOccupancyBikePointsIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOccupancyCarPark = os.getOccupancyCarPark.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOccupancyCarParkId = os.getOccupancyCarParkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOccupancyChargeConnector = os.getOccupancyChargeConnector.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOccupancyChargeConnectorIds = os.getOccupancyChargeConnectorIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
