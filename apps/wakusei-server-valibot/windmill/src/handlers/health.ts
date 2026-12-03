import { os } from '@orpc/server'
import * as v from 'valibot'
import { DetailedHealthResponseSchema, HealthStatusResponseSchema } from '../components'

export const getHealthStatus = os
  .route({
    method: 'GET',
    path: '/health/status',
    tags: ['health'],
    summary: 'health status',
    description:
      'Health status endpoint. Returns cached health status (database connectivity, worker count).\nCache TTL is fixed at 5 seconds. Use force=true query parameter to bypass cache.\nNote: This endpoint is intentionally different from Kubernetes probes to avoid confusion.\nFor k8s liveness/readiness probes, use /version endpoint.\n',
    successDescription: 'server is healthy or degraded',
  })
  .input(
    v.object({
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(HealthStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthDetailed = os
  .route({
    method: 'GET',
    path: '/health/detailed',
    tags: ['health'],
    summary: 'detailed health status',
    description:
      'Returns detailed health information including database pool stats, worker details, and queue status.\nRequires authentication. Use for monitoring dashboards and debugging.\nThis endpoint always returns fresh data (no caching).\n',
    successDescription: 'server is healthy or degraded',
  })
  .output(DetailedHealthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
