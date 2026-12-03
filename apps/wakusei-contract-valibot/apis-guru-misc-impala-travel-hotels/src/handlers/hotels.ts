import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHotels = os.getHotels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHotelsHotelId = os.getHotelsHotelId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHotelsHotelIdRatePlans = os.getHotelsHotelIdRatePlans.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHotelsHotelIdRatePlansRatePlanId = os.getHotelsHotelIdRatePlansRatePlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
