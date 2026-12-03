import { os } from '@orpc/server'
import { CreateClassifierRequestSchema, CreateClassifierResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateClassifier = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateClassifier',
    description:
      "Creates a classifier in the user's account. This can be a <code>GrokClassifier</code>, an <code>XMLClassifier</code>, a <code>JsonClassifier</code>, or a <code>CsvClassifier</code>, depending on which field of the request is present.",
    successDescription: 'Success',
  })
  .input(CreateClassifierRequestSchema)
  .output(CreateClassifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
