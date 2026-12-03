import { os } from '@orpc/server'
import {
  UpdateServiceSyncConfigInputSchema,
  UpdateServiceSyncConfigOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720UpdateServiceSyncConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.UpdateServiceSyncConfig',
    description: 'Update the Proton Ops config file.',
    successDescription: 'Success',
  })
  .input(UpdateServiceSyncConfigInputSchema)
  .output(UpdateServiceSyncConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
