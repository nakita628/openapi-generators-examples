import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ComplianceSummarySchema } from '../components'

const t = initTRPC.create()

export const listingViolationSummaryRouter = t.router({
  getListingViolationSummary: t.procedure
    .input(v.partial(v.object({ compliance_type: v.string() })))
    .output(ComplianceSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
