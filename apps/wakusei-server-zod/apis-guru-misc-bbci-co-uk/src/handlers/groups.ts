import { os } from '@orpc/server'
import * as z from 'zod'
import { IblSchema } from '../components'

export const getGroupsPopularEpisodes = os
  .route({
    method: 'GET',
    path: '/groups/popular/episodes',
    tags: ['Episodes'],
    summary: 'Get programmes popular',
    description: 'Get programmes popular',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      page: z.coerce.bigint().pipe(z.int64()),
      per_page: z.coerce.bigint().pipe(z.int64()),
      initial_child_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(4),
        )
        .default(4),
      sort: z.string(),
      sort_direction: z.enum(['asc', 'desc']),
      availability: z.enum(['all', 'available']).default('available'),
      mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsPidEpisodes = os
  .route({
    method: 'GET',
    path: '/groups/{pid}/episodes',
    tags: ['Episodes'],
    summary: 'Get episodes by group, brand or series',
    description: 'Get episodes by group, brand or series',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      pid: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      page: z.coerce.bigint().pipe(z.int64()),
      per_page: z.coerce.bigint().pipe(z.int64()),
      initial_child_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(4),
        )
        .default(4),
      sort: z.string(),
      sort_direction: z.enum(['asc', 'desc']),
      availability: z.enum(['all', 'available']).default('available'),
      mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
