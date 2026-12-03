import { os } from '@orpc/server'
import { DeleteConnectionMessageSchema, DeleteConnectionResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DeleteConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteConnection',
    description: 'Deletes the connection between a replication instance and an endpoint.',
    successDescription: 'Success',
  })
  .input(DeleteConnectionMessageSchema)
  .output(DeleteConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
