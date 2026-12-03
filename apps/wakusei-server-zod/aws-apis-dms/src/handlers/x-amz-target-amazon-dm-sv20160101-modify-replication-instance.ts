import { os } from '@orpc/server'
import {
  ModifyReplicationInstanceMessageSchema,
  ModifyReplicationInstanceResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101ModifyReplicationInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance',
    description:
      '<p>Modifies the replication instance to apply new settings. You can change one or more parameters by specifying these parameters and the new values in the request.</p> <p>Some settings are applied during the maintenance window.</p> <p/>',
    successDescription: 'Success',
  })
  .input(ModifyReplicationInstanceMessageSchema)
  .output(ModifyReplicationInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
