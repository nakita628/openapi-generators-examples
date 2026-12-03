import { os } from '@orpc/server'
import {
  DeleteRealtimeEndpointInputSchema,
  DeleteRealtimeEndpointOutputSchema,
} from '../components'

export const postXAmzTargetAmazonML20141212DeleteRealtimeEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.DeleteRealtimeEndpoint',
    description: 'Deletes a real time endpoint of an <code>MLModel</code>.',
    successDescription: 'Success',
  })
  .input(DeleteRealtimeEndpointInputSchema)
  .output(DeleteRealtimeEndpointOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
