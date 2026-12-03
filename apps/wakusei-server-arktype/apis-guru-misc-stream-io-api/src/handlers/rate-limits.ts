import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetRateLimitsResponseSchema } from '../components'

export const getRateLimits = os
  .route({
    method: 'GET',
    path: '/rate_limits',
    tags: ['Settings'],
    summary: 'Get rate limits',
    description: 'Get rate limits usage and quotas',
    successDescription: 'Get Rate Limits Response',
  })
  .input(
    type({
      'server_side?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to include server-side platform limits or not'),
      'android?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to include Android platform limits or not'),
      'ios?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to include iOS platform limits or not'),
      'web?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to include web platform limits or not'),
      'endpoints?': type('string').describe(
        'Specific endpoints to show limits for, as a comma-separated list of values',
      ),
    }),
  )
  .output(GetRateLimitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
