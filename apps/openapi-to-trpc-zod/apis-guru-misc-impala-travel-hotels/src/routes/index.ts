import { initTRPC } from '@trpc/server'
import { bookingsRouter } from './bookings'
import { hotelsRouter } from './hotels'

const t = initTRPC.create()

export const appRouter = t.router({ bookings: bookingsRouter, hotels: hotelsRouter })
