import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPlatform = os
  .route({
    method: 'GET',
    path: '/platform',
    tags: ['Platform'],
    summary: 'Platform Collection',
    description: 'Return a list of available platforms.',
  })
  .input(
    v.object({
      aliases: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPlatformId = os
  .route({
    method: 'GET',
    path: '/platform/{platformId}',
    tags: ['Platform'],
    summary: 'Platform Detail',
    description: 'Return the content of the selected platform.',
  })
  .input(v.object({ platformId: v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPlatformIdRegion = os
  .route({
    method: 'GET',
    path: '/platform/{platformId}/region',
    tags: ['Platform'],
    summary: 'Platform Region Collection',
    description: 'Return a list of regions for a platform.',
  })
  .input(
    v.object({
      platformId: v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3'),
      aliases: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
