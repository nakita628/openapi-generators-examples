import { os } from '@orpc/server'
import { DeleteReportGroupInputSchema, DeleteReportGroupOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006DeleteReportGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.DeleteReportGroup',
    description:
      'Deletes a report group. Before you delete a report group, you must delete its reports. ',
    successDescription: 'Success',
  })
  .input(DeleteReportGroupInputSchema)
  .output(DeleteReportGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
