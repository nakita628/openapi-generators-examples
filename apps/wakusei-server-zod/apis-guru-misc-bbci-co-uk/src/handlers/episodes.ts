import { os } from '@orpc/server'
import * as z from 'zod'
import { IblSchema } from '../components'

export const getEpisodesPid = os
  .route({
    method: 'GET',
    path: '/episodes/{pid}',
    tags: ['Episodes'],
    summary: 'Episode for a given pid.',
    description: 'Get the episode for a given episode identifier.',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      pid: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodesPidNext = os
  .route({
    method: 'GET',
    path: '/episodes/{pid}/next',
    tags: ['Episodes'],
    summary: 'Get Onward Journey',
    description: 'Get Onward Journey (next programme)',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      pid: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodesPidPostrolls = os
  .route({
    method: 'GET',
    path: '/episodes/{pid}/postrolls',
    tags: ['Episodes'],
    summary: 'Get Follow-ups (post-rolls)',
    description: 'Get Follow-ups (post-rolls)',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      pid: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodesPidPrerolls = os
  .route({
    method: 'GET',
    path: '/episodes/{pid}/prerolls',
    tags: ['Episodes'],
    summary: 'Get Trailers (pre-rolls)',
    description: 'Get Trailers (pre-rolls)',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      pid: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEpisodesPidRecommendations = os
  .route({
    method: 'GET',
    path: '/episodes/{pid}/recommendations',
    tags: ['Episodes'],
    summary: 'Get programme recommendations',
    description: 'Get programme recommendations',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      pid: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      page: z.coerce.bigint().pipe(z.int64()),
      per_page: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
