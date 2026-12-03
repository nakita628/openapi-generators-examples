import { os } from '@orpc/server'
import { UpdateClassifierRequestSchema, UpdateClassifierResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateClassifier = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateClassifier',
    description:
      'Modifies an existing classifier (a <code>GrokClassifier</code>, an <code>XMLClassifier</code>, a <code>JsonClassifier</code>, or a <code>CsvClassifier</code>, depending on which field is present).',
    successDescription: 'Success',
  })
  .input(UpdateClassifierRequestSchema)
  .output(UpdateClassifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
