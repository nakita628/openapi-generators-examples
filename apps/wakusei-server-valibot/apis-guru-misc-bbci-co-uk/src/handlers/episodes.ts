import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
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
    v.object({
      pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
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
    v.object({
      pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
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
    v.object({
      pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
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
    v.object({
      pid: v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
