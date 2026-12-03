import { os } from '@orpc/server'
import { DeleteStackRequestSchema, DeleteStackResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDeleteStack = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteStack',
    description:
      'Deletes the specified stack. After the stack is deleted, the application streaming environment provided by the stack is no longer available to users. Also, any reservations made for application streaming sessions for the stack are released.',
    successDescription: 'Success',
  })
  .input(DeleteStackRequestSchema)
  .output(DeleteStackResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
