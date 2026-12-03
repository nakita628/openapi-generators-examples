import { os } from '@orpc/server'
import * as z from 'zod'

export const getPlatform = os
  .route({
    method: 'GET',
    path: '/platform',
    tags: ['Platform'],
    summary: 'Platform Collection',
    description: 'Return a list of available platforms.',
  })
  .input(z.object({ aliases: z.stringbool().default(true).exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformPlatformId = os
  .route({
    method: 'GET',
    path: '/platform/{platformId}',
    tags: ['Platform'],
    summary: 'Platform Detail',
    description: 'Return the content of the selected platform.',
  })
  .input(z.object({ platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }))
  .output(z.object({}))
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
    z.object({
      platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3'),
      aliases: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
