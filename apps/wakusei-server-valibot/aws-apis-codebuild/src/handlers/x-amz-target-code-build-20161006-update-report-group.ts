import { os } from '@orpc/server'
import { UpdateReportGroupInputSchema, UpdateReportGroupOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006UpdateReportGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.UpdateReportGroup',
    description: ' Updates a report group. ',
    successDescription: 'Success',
  })
  .input(UpdateReportGroupInputSchema)
  .output(UpdateReportGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
