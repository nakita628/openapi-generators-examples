import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConformancePackNamesToSummarizeListSchema,
  GetConformancePackComplianceSummaryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummary: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ConformancePackNames: z.intersection(
          ConformancePackNamesToSummarizeListSchema,
          z.any().meta({ description: 'Names of conformance packs.' }),
        ),
      }),
    )
    .output(GetConformancePackComplianceSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
