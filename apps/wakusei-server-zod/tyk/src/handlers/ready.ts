import { os } from '@orpc/server'
import { HealthCheckResponseSchema } from '../components'

export const getReady = os
  .route({
    method: 'GET',
    path: '/ready',
    tags: ['Health Checking'],
    summary: 'Check if the Tyk Gateway is ready to serve requests.',
    description:
      'The `/ready` endpoint is used for readiness checks and can be renamed using the `readiness_check_endpoint_name` configuration option.',
    successDescription: 'Success.',
  })
  .output(HealthCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
