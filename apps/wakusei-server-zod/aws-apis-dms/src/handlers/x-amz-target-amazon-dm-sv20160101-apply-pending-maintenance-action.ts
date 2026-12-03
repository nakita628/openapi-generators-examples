import { os } from '@orpc/server'
import {
  ApplyPendingMaintenanceActionMessageSchema,
  ApplyPendingMaintenanceActionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceAction = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction',
    description:
      'Applies a pending maintenance action to a resource (for example, to a replication instance).',
    successDescription: 'Success',
  })
  .input(ApplyPendingMaintenanceActionMessageSchema)
  .output(ApplyPendingMaintenanceActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
