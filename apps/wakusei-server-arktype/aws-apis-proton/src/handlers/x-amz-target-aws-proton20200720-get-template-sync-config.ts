import { os } from '@orpc/server'
import { GetTemplateSyncConfigInputSchema, GetTemplateSyncConfigOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720GetTemplateSyncConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.GetTemplateSyncConfig',
    description: 'Get detail data for a template sync configuration.',
    successDescription: 'Success',
  })
  .input(GetTemplateSyncConfigInputSchema)
  .output(GetTemplateSyncConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
