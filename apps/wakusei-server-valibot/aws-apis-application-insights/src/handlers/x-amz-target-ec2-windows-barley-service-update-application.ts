import { os } from '@orpc/server'
import { UpdateApplicationRequestSchema, UpdateApplicationResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceUpdateApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication',
    description: 'Updates the application.',
    successDescription: 'Success',
  })
  .input(UpdateApplicationRequestSchema)
  .output(UpdateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
