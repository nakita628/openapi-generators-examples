import { os } from '@orpc/server'
import { GetClassifierRequestSchema, GetClassifierResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetClassifier = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetClassifier',
    description: 'Retrieve a classifier by name.',
    successDescription: 'Success',
  })
  .input(GetClassifierRequestSchema)
  .output(GetClassifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
