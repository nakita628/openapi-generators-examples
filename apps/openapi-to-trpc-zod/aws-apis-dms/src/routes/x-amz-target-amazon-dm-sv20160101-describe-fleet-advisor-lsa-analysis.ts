import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFleetAdvisorLsaAnalysisResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysis: t.procedure
    .input(
      z.object({ MaxRecords: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(DescribeFleetAdvisorLsaAnalysisResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
