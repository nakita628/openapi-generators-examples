import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PagedComplianceViolationCollectionSchema } from '../components'

const t = initTRPC.create()

export const listingViolationRouter = t.router({
  getListingViolation: t.procedure
    .input(
      v.partial(
        v.object({
          compliance_type: v.string(),
          offset: v.string(),
          listing_id: v.string(),
          limit: v.string(),
          filter: v.string(),
        }),
      ),
    )
    .output(PagedComplianceViolationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
