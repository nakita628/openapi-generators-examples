import { os } from '@orpc/server'
import { GetServiceSyncConfigInputSchema, GetServiceSyncConfigOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720GetServiceSyncConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetServiceSyncConfig',
    description: 'Get detailed information for the service sync configuration.',
    successDescription: 'Success',
  })
  .input(GetServiceSyncConfigInputSchema)
  .output(GetServiceSyncConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
