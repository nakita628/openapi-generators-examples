import { os } from '@orpc/server'
import { BatchGetReportGroupsInputSchema, BatchGetReportGroupsOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006BatchGetReportGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.BatchGetReportGroups',
    description: ' Returns an array of report groups. ',
    successDescription: 'Success',
  })
  .input(BatchGetReportGroupsInputSchema)
  .output(BatchGetReportGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
