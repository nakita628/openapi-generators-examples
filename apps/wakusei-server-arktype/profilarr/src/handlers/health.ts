import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHealth = os
  .route({
    method: 'GET',
    path: '/health',
    tags: ['System'],
    summary: 'Health Check',
    description:
      'Public endpoint, no authentication required. Use this for uptime monitors\nand load balancers. Returns 200 for healthy or degraded, 503 for unhealthy.\n',
    successDescription: 'System is healthy or degraded (status field indicates which)',
  })
  .output(
    type({
      status: type("'healthy' | 'degraded' | 'unhealthy'").describe('Overall health status'),
      timestamp: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Current server time'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
