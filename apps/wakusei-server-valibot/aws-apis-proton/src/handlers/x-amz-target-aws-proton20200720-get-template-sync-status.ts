import { os } from '@orpc/server'
import { GetTemplateSyncStatusInputSchema, GetTemplateSyncStatusOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720GetTemplateSyncStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetTemplateSyncStatus',
    description: 'Get the status of a template sync.',
    successDescription: 'Success',
  })
  .input(GetTemplateSyncStatusInputSchema)
  .output(GetTemplateSyncStatusOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
