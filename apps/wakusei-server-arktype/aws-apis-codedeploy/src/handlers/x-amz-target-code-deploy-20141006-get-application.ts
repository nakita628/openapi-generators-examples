import { os } from '@orpc/server'
import { GetApplicationInputSchema, GetApplicationOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006GetApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.GetApplication',
    description: 'Gets information about an application.',
    successDescription: 'Success',
  })
  .input(GetApplicationInputSchema)
  .output(GetApplicationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
