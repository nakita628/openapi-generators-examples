import { os } from '@orpc/server'
import {
  BatchGetDataQualityResultRequestSchema,
  BatchGetDataQualityResultResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueBatchGetDataQualityResult = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchGetDataQualityResult',
    description: 'Retrieves a list of data quality results for the specified result IDs.',
    successDescription: 'Success',
  })
  .input(BatchGetDataQualityResultRequestSchema)
  .output(BatchGetDataQualityResultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
