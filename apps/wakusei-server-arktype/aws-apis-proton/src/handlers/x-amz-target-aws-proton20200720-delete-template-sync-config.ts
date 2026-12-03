import { os } from '@orpc/server'
import {
  DeleteTemplateSyncConfigInputSchema,
  DeleteTemplateSyncConfigOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720DeleteTemplateSyncConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.DeleteTemplateSyncConfig',
    description: 'Delete a template sync configuration.',
    successDescription: 'Success',
  })
  .input(DeleteTemplateSyncConfigInputSchema)
  .output(DeleteTemplateSyncConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
