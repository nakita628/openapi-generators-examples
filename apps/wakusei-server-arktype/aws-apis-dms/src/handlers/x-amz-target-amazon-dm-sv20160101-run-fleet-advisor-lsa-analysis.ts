import { os } from '@orpc/server'
import { RunFleetAdvisorLsaAnalysisResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysis = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis',
    description:
      'Runs large-scale assessment (LSA) analysis on every Fleet Advisor collector in your account.',
    successDescription: 'Success',
  })
  .output(RunFleetAdvisorLsaAnalysisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
