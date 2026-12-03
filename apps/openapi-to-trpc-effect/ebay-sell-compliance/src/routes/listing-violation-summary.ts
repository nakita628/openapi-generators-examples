import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ComplianceSummarySchema } from '../components'

const t = initTRPC.create()

export const listingViolationSummaryRouter = t.router({
  getListingViolationSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ compliance_type: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ComplianceSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
