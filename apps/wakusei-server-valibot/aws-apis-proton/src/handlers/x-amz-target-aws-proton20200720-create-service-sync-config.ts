import { os } from '@orpc/server'
import {
  CreateServiceSyncConfigInputSchema,
  CreateServiceSyncConfigOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720CreateServiceSyncConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig',
    description: 'Create the Proton Ops configuration file.',
    successDescription: 'Success',
  })
  .input(CreateServiceSyncConfigInputSchema)
  .output(CreateServiceSyncConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
