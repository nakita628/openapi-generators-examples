import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMetrics = os
  .route({
    method: 'GET',
    path: '/metrics',
    tags: ['Service'],
    summary: 'Collect Prometheus metrics data',
    description:
      'Collect metrics data including app info, collections info, cluster info and statistics',
    successDescription: 'Metrics data in Prometheus format',
  })
  .input(
    type({
      'anonymize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_collection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
