import { initTRPC } from '@trpc/server'
import { availableRouter } from './available'
import { bookingRouter } from './booking'
import { bookingsRouter } from './bookings'
import { healthRouter } from './health'
import { merchantRouter } from './merchant'
import { productRouter } from './product'
import { searchRouter } from './search'
import { taxonomyRouter } from './taxonomy'

const t = initTRPC.create()

export const appRouter = t.router({
  available: availableRouter,
  booking: bookingRouter,
  bookings: bookingsRouter,
  health: healthRouter,
  merchant: merchantRouter,
  product: productRouter,
  search: searchRouter,
  taxonomy: taxonomyRouter,
})
