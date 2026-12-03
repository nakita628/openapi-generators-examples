import { os } from '@orpc/server'
import {
  UpdateServiceSyncBlockerInputSchema,
  UpdateServiceSyncBlockerOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720UpdateServiceSyncBlocker = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker',
    description: 'Update the service sync blocker by resolving it.',
    successDescription: 'Success',
  })
  .input(UpdateServiceSyncBlockerInputSchema)
  .output(UpdateServiceSyncBlockerOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
