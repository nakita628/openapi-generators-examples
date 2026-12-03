import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConformancePackNamesToSummarizeListSchema,
  GetConformancePackComplianceSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummary: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ConformancePackNames: v.intersect([
          ConformancePackNamesToSummarizeListSchema,
          v.pipe(v.any(), v.description('Names of conformance packs.')),
        ]),
      }),
    )
    .output(GetConformancePackComplianceSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
