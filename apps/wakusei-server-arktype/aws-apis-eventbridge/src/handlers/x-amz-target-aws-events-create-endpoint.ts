import { os } from '@orpc/server'
import { CreateEndpointRequestSchema, CreateEndpointResponseSchema } from '../components'

export const postXAmzTargetAWSEventsCreateEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.CreateEndpoint',
    description:
      'Creates a global endpoint. Global endpoints improve your application\'s availability by making it regional-fault tolerant. To do this, you define a primary and secondary Region with event buses in each Region. You also create a Amazon Route 53 health check that will tell EventBridge to route events to the secondary Region when an "unhealthy" state is encountered and events will be routed back to the primary Region when the health check reports a "healthy" state.',
    successDescription: 'Success',
  })
  .input(CreateEndpointRequestSchema)
  .output(CreateEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
