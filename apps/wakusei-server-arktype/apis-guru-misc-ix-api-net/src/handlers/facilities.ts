import { os } from '@orpc/server'
import { type } from 'arktype'
import { FacilitySchema } from '../components'

export const getFacilities = os
  .route({
    method: 'GET',
    path: '/facilities',
    tags: ['facilities'],
    description: 'Get a (filtered) list of `facilities`.',
    successDescription: 'List of: Facility',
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
      'organisation_name?': type('string'),
      'metro_area?': type('string'),
      'metro_area_network?': type('string'),
      'address_country?': type('string'),
      'address_locality?': type('string'),
      'postal_code?': type('string'),
    }),
  )
  .output(type(FacilitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFacilitiesId = os
  .route({
    method: 'GET',
    path: '/facilities/{id}',
    tags: ['facilities'],
    description: 'Retrieve a facility by id',
    successDescription: 'List of: Facility',
  })
  .input(type({ id: type('string').describe('') }))
  .output(type(FacilitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
