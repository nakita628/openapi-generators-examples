import { os } from '@orpc/server'
import {
  GetServiceInstanceSyncStatusInputSchema,
  GetServiceInstanceSyncStatusOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720GetServiceInstanceSyncStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus',
    description: 'Get the status of the synced service instance.',
    successDescription: 'Success',
  })
  .input(GetServiceInstanceSyncStatusInputSchema)
  .output(GetServiceInstanceSyncStatusOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
