import { os } from '@orpc/server'
import {
  BatchGetCustomEntityTypesRequestSchema,
  BatchGetCustomEntityTypesResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueBatchGetCustomEntityTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchGetCustomEntityTypes',
    description: 'Retrieves the details for the custom patterns specified by a list of names.',
    successDescription: 'Success',
  })
  .input(BatchGetCustomEntityTypesRequestSchema)
  .output(BatchGetCustomEntityTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
