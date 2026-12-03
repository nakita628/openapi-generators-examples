import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ComplianceStringFilterListSchema,
  ListResourceComplianceSummariesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListResourceComplianceSummariesRouter = t.router({
  postXAmzTargetAmazonSSMListResourceComplianceSummaries: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            ComplianceStringFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'One or more filters. Use a filter to return a more specific list of results.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListResourceComplianceSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
