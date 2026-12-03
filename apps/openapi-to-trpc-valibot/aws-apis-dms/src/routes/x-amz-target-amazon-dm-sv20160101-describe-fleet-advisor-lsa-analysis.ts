import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeFleetAdvisorLsaAnalysisResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysis: t.procedure
    .input(v.partial(v.object({ MaxRecords: v.string(), NextToken: v.string() })))
    .output(DescribeFleetAdvisorLsaAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
