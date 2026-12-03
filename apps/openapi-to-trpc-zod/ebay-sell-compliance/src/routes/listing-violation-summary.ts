import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ComplianceSummarySchema } from '../components'

const t = initTRPC.create()

export const listingViolationSummaryRouter = t.router({
  getListingViolationSummary: t.procedure
    .input(z.object({ compliance_type: z.string().exactOptional() }))
    .output(ComplianceSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
