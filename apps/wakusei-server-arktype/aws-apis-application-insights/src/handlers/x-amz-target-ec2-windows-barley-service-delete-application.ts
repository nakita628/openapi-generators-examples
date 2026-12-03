import { os } from '@orpc/server'
import { DeleteApplicationRequestSchema, DeleteApplicationResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceDeleteApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication',
    description:
      'Removes the specified application from monitoring. Does not delete the application.',
    successDescription: 'Success',
  })
  .input(DeleteApplicationRequestSchema)
  .output(DeleteApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
