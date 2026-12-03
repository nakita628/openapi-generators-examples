import { os } from '@orpc/server'
import { CreateStackRequestSchema, CreateStackResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCreateStack = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CreateStack',
    description:
      'Creates a stack to start streaming applications to users. A stack consists of an associated fleet, user access policies, and storage configurations. ',
    successDescription: 'Success',
  })
  .input(CreateStackRequestSchema)
  .output(CreateStackResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
