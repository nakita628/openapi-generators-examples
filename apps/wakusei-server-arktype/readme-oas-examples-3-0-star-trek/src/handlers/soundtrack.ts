import { os } from '@orpc/server'
import { type } from 'arktype'
import { SoundtrackBaseResponseSchema, SoundtrackFullResponseSchema } from '../components'

export const getSoundtrack = os
  .route({
    method: 'GET',
    path: '/soundtrack',
    tags: ['Soundtrack'],
    description: 'Retrival of a single soundtrack',
  })
  .input(type({ uid: type('string'), 'apiKey?': type('string') }))
  .output(SoundtrackFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSoundtrackSearch = os
  .route({
    method: 'GET',
    path: '/soundtrack/search',
    tags: ['Soundtrack'],
    description: 'Pagination over soundtracks',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': type('string'),
    }),
  )
  .output(SoundtrackBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSoundtrackSearch = os
  .route({
    method: 'POST',
    path: '/soundtrack/search',
    tags: ['Soundtrack'],
    description: 'Searching soundtracks',
  })
  .input(
    type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('string'),
      'apiKey?': type('string'),
    }),
  )
  .output(SoundtrackBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
