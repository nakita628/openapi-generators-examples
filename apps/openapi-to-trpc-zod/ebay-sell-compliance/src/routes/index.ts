import { initTRPC } from '@trpc/server'
import { listingViolationRouter } from './listing-violation'
import { listingViolationSummaryRouter } from './listing-violation-summary'
import { suppressListingViolationRouter } from './suppress-listing-violation'

const t = initTRPC.create()

export const appRouter = t.router({
  listingViolation: listingViolationRouter,
  listingViolationSummary: listingViolationSummaryRouter,
  suppressListingViolation: suppressListingViolationRouter,
})
