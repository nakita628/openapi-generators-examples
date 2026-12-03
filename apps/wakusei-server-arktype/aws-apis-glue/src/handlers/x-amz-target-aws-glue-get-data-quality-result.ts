import { os } from '@orpc/server'
import {
  GetDataQualityResultRequestSchema,
  GetDataQualityResultResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetDataQualityResult = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetDataQualityResult',
    description: 'Retrieves the result of a data quality rule evaluation.',
    successDescription: 'Success',
  })
  .input(GetDataQualityResultRequestSchema)
  .output(GetDataQualityResultResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
