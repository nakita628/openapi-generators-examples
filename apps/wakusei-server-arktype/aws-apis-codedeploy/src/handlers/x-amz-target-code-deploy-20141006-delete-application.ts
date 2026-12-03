import { os } from '@orpc/server'
import { DeleteApplicationInputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006DeleteApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.DeleteApplication',
    description: 'Deletes an application.',
    successDescription: 'Success',
  })
  .input(DeleteApplicationInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
