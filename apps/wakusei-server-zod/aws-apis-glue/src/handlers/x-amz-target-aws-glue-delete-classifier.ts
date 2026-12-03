import { os } from '@orpc/server'
import { DeleteClassifierRequestSchema, DeleteClassifierResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteClassifier = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteClassifier',
    description: 'Removes a classifier from the Data Catalog.',
    successDescription: 'Success',
  })
  .input(DeleteClassifierRequestSchema)
  .output(DeleteClassifierResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
