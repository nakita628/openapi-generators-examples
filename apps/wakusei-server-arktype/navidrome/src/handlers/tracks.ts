import { os } from '@orpc/server'
import { type } from 'arktype'
import { TrackListSchema, TrackResponseSchema } from '../components'

export const getTracks = os
  .route({
    method: 'GET',
    path: '/tracks',
    tags: ['tracks'],
    summary: 'List tracks',
    description:
      'Tracks in the libraries the caller can access, with the extras named in `include`. Tracks whose file is missing are not listed.',
    successDescription: 'A page of tracks.',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2000'),
      'sort?': type('string').narrow(
        (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
      ),
      'seed?': type('string').and(/^[A-Za-z0-9_-]{1,64}$/),
      'ids?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).array(),
          ).and(type('unknown[] <= 200')),
        ),
      ),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).array(),
          ).and(type('unknown[] <= 32')),
        ),
      ),
    }),
  )
  .output(TrackListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTracksId = os
  .route({
    method: 'GET',
    path: '/tracks/{id}',
    tags: ['tracks'],
    summary: 'Get a track',
    description:
      'One track, with the extras named in `include`. A track in a library the caller cannot access, or whose file is missing, answers 404.',
    successDescription: 'The track.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
              ),
            ).array(),
          ).and(type('unknown[] <= 32')),
        ),
      ),
    }),
  )
  .output(TrackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
