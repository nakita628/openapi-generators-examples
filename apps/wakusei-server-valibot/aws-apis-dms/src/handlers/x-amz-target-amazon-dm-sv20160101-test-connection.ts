import { os } from '@orpc/server'
import { TestConnectionMessageSchema, TestConnectionResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101TestConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.TestConnection',
    description: 'Tests the connection between the replication instance and the endpoint.',
    successDescription: 'Success',
  })
  .input(TestConnectionMessageSchema)
  .output(TestConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
