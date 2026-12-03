import { initTRPC } from '@trpc/server'
import { addressesOutputFormatRouter } from './addresses-output-format'
import { intersectionsRouter } from './intersections'
import { occupantsRouter } from './occupants'
import { parcelsRouter } from './parcels'
import { sitesRouter } from './sites'

const t = initTRPC.create()

export const appRouter = t.router({
  addressesOutputFormat: addressesOutputFormatRouter,
  intersections: intersectionsRouter,
  occupants: occupantsRouter,
  parcels: parcelsRouter,
  sites: sitesRouter,
})
