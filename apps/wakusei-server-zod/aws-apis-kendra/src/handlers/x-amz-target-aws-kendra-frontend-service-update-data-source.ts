import { os } from '@orpc/server'
import { UpdateDataSourceRequestSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceUpdateDataSource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource',
    description: 'Updates an existing Amazon Kendra data source connector.',
    successDescription: 'Success',
  })
  .input(UpdateDataSourceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
