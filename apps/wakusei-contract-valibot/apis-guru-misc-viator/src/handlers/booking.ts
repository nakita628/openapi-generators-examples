import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBookingAvailability = os.postBookingAvailability.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookingAvailabilityDates = os.getBookingAvailabilityDates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBookingAvailabilityTourgrades = os.postBookingAvailabilityTourgrades.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBookingAvailabilityTourgradesPricingmatrix =
  os.postBookingAvailabilityTourgradesPricingmatrix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookingBook = os.postBookingBook.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookingCalculateprice = os.postBookingCalculateprice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBookingHotels = os.getBookingHotels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookingMybookings = os.getBookingMybookings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookingPastbooking = os.getBookingPastbooking.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookingPricingmatrix = os.postBookingPricingmatrix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookingStatus = os.postBookingStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookingStatusItems = os.postBookingStatusItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBookingVoucher = os.getBookingVoucher.handler(async ({ input }) => { throw new Error('Not implemented') })
