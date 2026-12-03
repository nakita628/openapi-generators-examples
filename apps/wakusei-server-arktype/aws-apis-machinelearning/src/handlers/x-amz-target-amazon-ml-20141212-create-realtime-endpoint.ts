import { os } from '@orpc/server'
import {
  CreateRealtimeEndpointInputSchema,
  CreateRealtimeEndpointOutputSchema,
} from '../components'

export const postXAmzTargetAmazonML20141212CreateRealtimeEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.CreateRealtimeEndpoint',
    description:
      'Creates a real-time endpoint for the <code>MLModel</code>. The endpoint contains the URI of the <code>MLModel</code>; that is, the location to send real-time prediction requests for the specified <code>MLModel</code>.',
    successDescription: 'Success',
  })
  .input(CreateRealtimeEndpointInputSchema)
  .output(CreateRealtimeEndpointOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
