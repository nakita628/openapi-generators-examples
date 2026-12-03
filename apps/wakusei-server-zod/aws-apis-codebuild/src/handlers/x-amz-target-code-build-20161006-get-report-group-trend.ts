import { os } from '@orpc/server'
import { GetReportGroupTrendInputSchema, GetReportGroupTrendOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006GetReportGroupTrend = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.GetReportGroupTrend',
    description: 'Analyzes and accumulates test report values for the specified test reports.',
    successDescription: 'Success',
  })
  .input(GetReportGroupTrendInputSchema)
  .output(GetReportGroupTrendOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
