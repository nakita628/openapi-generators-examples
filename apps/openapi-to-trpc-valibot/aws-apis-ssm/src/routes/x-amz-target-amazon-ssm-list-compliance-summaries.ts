import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ComplianceStringFilterListSchema,
  ListComplianceSummariesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListComplianceSummariesRouter = t.router({
  postXAmzTargetAmazonSSMListComplianceSummaries: t.procedure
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
                'One or more compliance or inventory filters. Use a filter to return a more specific list of results.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListComplianceSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
