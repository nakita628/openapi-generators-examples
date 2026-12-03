import { os } from '@orpc/server'
import { CreateReportGroupInputSchema, CreateReportGroupOutputSchema } from '../components'

export const postXAmzTargetCodeBuild20161006CreateReportGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.CreateReportGroup',
    description: ' Creates a report group. A report group contains a collection of reports. ',
    successDescription: 'Success',
  })
  .input(CreateReportGroupInputSchema)
  .output(CreateReportGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
