import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeFleetAdvisorLsaAnalysisResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysis = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis',
    description:
      'Provides descriptions of large-scale assessment (LSA) analyses produced by your Fleet Advisor collectors. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxRecords: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(DescribeFleetAdvisorLsaAnalysisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
