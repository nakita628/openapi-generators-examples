import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PagedComplianceViolationCollectionSchema } from '../components'

const t = initTRPC.create()

export const listingViolationRouter = t.router({
  getListingViolation: t.procedure
    .input(
      z.object({
        compliance_type: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        listing_id: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(PagedComplianceViolationCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
