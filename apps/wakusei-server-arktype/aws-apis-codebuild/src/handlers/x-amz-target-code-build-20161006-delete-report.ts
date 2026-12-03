import { os } from '@orpc/server'
import { DeleteReportInputSchema, DeleteReportOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006DeleteReport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.DeleteReport',
    description: ' Deletes a report. ',
    successDescription: 'Success',
  })
  .input(DeleteReportInputSchema)
  .output(DeleteReportOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
