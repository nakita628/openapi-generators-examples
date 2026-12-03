import { os } from '@orpc/server'
import { BatchGetReportsInputSchema, BatchGetReportsOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006BatchGetReports = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.BatchGetReports',
    description: ' Returns an array of reports. ',
    successDescription: 'Success',
  })
  .input(BatchGetReportsInputSchema)
  .output(BatchGetReportsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
