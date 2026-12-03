import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ComplianceStringFilterListSchema,
  ListResourceComplianceSummariesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListResourceComplianceSummariesRouter = t.router({
  postXAmzTargetAmazonSSMListResourceComplianceSummaries: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ComplianceStringFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'One or more filters. Use a filter to return a more specific list of results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResourceComplianceSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
