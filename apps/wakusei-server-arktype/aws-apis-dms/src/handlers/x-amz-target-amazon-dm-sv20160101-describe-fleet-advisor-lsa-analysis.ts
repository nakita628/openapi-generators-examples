import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeFleetAdvisorLsaAnalysisResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysis = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis',
    description:
      'Provides descriptions of large-scale assessment (LSA) analyses produced by your Fleet Advisor collectors. ',
    successDescription: 'Success',
  })
  .input(type({ 'MaxRecords?': type('string'), 'NextToken?': type('string') }))
  .output(DescribeFleetAdvisorLsaAnalysisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
