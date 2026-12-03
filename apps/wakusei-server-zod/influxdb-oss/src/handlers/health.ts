import { os } from '@orpc/server'
import { HealthCheckSchema } from '../components'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['Health', 'System information endpoints'],
    summary: 'Retrieve the health of the instance',
    description:
      "Returns the health of the instance.\n\n`--health-auth-mode` and `--hardening-enabled` reduce the response body\nfor callers without operator permissions.\nThose callers don't receive check messages, measure groups, `version`,\nor `commit`.\nThe status code never changes.\n",
    successDescription:
      'The instance is healthy.\nThe response body contains the health check items and status.\n',
  })
  .output(HealthCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
