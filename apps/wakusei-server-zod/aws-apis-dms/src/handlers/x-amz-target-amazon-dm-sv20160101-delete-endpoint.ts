import { os } from '@orpc/server'
import { DeleteEndpointMessageSchema, DeleteEndpointResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DeleteEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint',
    description:
      '<p>Deletes the specified endpoint.</p> <note> <p>All tasks associated with the endpoint must be deleted before you can delete the endpoint.</p> </note> <p/>',
    successDescription: 'Success',
  })
  .input(DeleteEndpointMessageSchema)
  .output(DeleteEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
