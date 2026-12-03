import { os } from '@orpc/server'
import { type } from 'arktype'
import { PersonIncludeSchema, PersonListSchema } from '../components'

export const getPeopleGeo = os
  .route({
    method: 'GET',
    path: '/people.geo',
    tags: ['people'],
    summary: 'People Geo',
    description:
      'Get list of people currently representing a given location.\n\n**Note:** Currently limited to state legislators and US Congress.  Governors & mayors are not included.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      lat: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Latitude of point.'),
      lng: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Longitude of point.'),
      'include?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PersonIncludeSchema).array(),
        )
        .describe('Additional information to include in the response.'),
      'apikey?': type('string'),
    }),
  )
  .output(PersonListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
