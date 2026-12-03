import { os } from '@orpc/server'
import {
  BatchAssociateUserStackRequestSchema,
  BatchAssociateUserStackResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStack = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack',
    description:
      'Associates the specified users with the specified stacks. Users in a user pool cannot be assigned to stacks with fleets that are joined to an Active Directory domain.',
    successDescription: 'Success',
  })
  .input(BatchAssociateUserStackRequestSchema)
  .output(BatchAssociateUserStackResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
