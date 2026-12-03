import { os } from '@orpc/server'
import {
  DeleteServiceSyncConfigInputSchema,
  DeleteServiceSyncConfigOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720DeleteServiceSyncConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.DeleteServiceSyncConfig',
    description: 'Delete the Proton Ops file.',
    successDescription: 'Success',
  })
  .input(DeleteServiceSyncConfigInputSchema)
  .output(DeleteServiceSyncConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
