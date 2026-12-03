import { os } from '@orpc/server'
import {
  BatchDisassociateUserStackRequestSchema,
  BatchDisassociateUserStackResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStack = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack',
    description: 'Disassociates the specified users from the specified stacks.',
    successDescription: 'Success',
  })
  .input(BatchDisassociateUserStackRequestSchema)
  .output(BatchDisassociateUserStackResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
