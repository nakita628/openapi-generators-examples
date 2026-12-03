import { os } from '@orpc/server'
import { type } from 'arktype'
import { PointOfPresenceSchema } from '../components'

export const getPops = os
  .route({
    method: 'GET',
    path: '/pops',
    tags: ['pops'],
    description: 'List all PoPs',
    successDescription: 'List of: Point Of Presence',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'facility?': type('string'),
      'metro_area_network?': type('string'),
      'capability_media_type?': type('string'),
      'capability_speed?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'capability_speed__lt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'capability_speed__lte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'capability_speed__gt?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'capability_speed__gte?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PointOfPresenceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPopsId = os
  .route({
    method: 'GET',
    path: '/pops/{id}',
    tags: ['pops'],
    description: 'Get a single point of presence',
    successDescription: 'Point Of Presence',
  })
  .input(type({ id: type('string').describe('') }))
  .output(PointOfPresenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
