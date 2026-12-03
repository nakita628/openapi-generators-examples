import { os } from '@orpc/server'
import { type } from 'arktype'
import { TelemetryDataSchema, UsageSchema } from '../components'

export const getTelemetry = os
  .route({
    method: 'GET',
    path: '/telemetry',
    tags: ['Service'],
    summary: 'Collect telemetry data',
    description:
      'Collect telemetry data including app info, system info, collections info, cluster info, configs and statistics',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'anonymize?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'details_level?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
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
  .output(
    type({
      'usage?': type(UsageSchema).or('unknown | null'),
      'time?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Time spent to process this request'),
      'status?': 'string',
      'result?': TelemetryDataSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
