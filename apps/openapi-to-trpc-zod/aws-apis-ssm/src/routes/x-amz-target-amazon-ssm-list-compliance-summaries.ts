import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ComplianceStringFilterListSchema,
  ListComplianceSummariesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListComplianceSummariesRouter = t.router({
  postXAmzTargetAmazonSSMListComplianceSummaries: t.procedure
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
                  'One or more compliance or inventory filters. Use a filter to return a more specific list of results.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListComplianceSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
