import { os } from '@orpc/server'
import { CreateApplicationInputSchema, CreateApplicationOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006CreateApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.CreateApplication',
    description: 'Creates an application.',
    successDescription: 'Success',
  })
  .input(CreateApplicationInputSchema)
  .output(CreateApplicationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
