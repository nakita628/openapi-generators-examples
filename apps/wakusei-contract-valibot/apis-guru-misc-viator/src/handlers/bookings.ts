import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBookingsCancelReasons = os.getBookingsCancelReasons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBookingsBookingReferenceCancel = os.postBookingsBookingReferenceCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBookingsBookingReferenceCancelQuote =
  os.getBookingsBookingReferenceCancelQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
