import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      server_side: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include server-side platform limits or not'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      android: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include Android platform limits or not'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      ios: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include iOS platform limits or not'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      web: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Whether to include web platform limits or not'),
          v.metadata({ writeOnly: true }),
        ),
      ),
      endpoints: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specific endpoints to show limits for, as a comma-separated list of values',
          ),
          v.metadata({ writeOnly: true }),
        ),
      ),
    }),
  )
  .output(GetRateLimitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
