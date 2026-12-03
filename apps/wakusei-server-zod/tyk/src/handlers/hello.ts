import { os } from '@orpc/server'
import { HealthCheckResponseSchema } from '../components'

export const getHello = os
  .route({
    method: 'GET',
    path: '/hello',
    tags: ['Health Checking'],
    summary: 'Check the health of the Tyk Gateway.',
    description:
      'From v2.7.5 you can now rename the `/hello`  endpoint by using the `health_check_endpoint_name` option.',
    successDescription: 'Success.',
  })
  .output(HealthCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
