import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
      'mixin?': type("'live' | 'promotions'"),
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
    type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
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
    type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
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
    type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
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
    type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
