import { os } from '@orpc/server'
import { UpdateApplicationInputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006UpdateApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.UpdateApplication',
    description: 'Changes the name of an application.',
    successDescription: 'Success',
  })
  .input(UpdateApplicationInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
