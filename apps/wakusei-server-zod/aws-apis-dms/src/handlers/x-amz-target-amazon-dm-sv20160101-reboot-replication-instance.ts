import { os } from '@orpc/server'
import {
  RebootReplicationInstanceMessageSchema,
  RebootReplicationInstanceResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101RebootReplicationInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance',
    description:
      'Reboots a replication instance. Rebooting results in a momentary outage, until the replication instance becomes available again.',
    successDescription: 'Success',
  })
  .input(RebootReplicationInstanceMessageSchema)
  .output(RebootReplicationInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
