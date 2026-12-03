import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetSatelliteResponseSchema, ListSatellitesResponseSchema } from '../components'

export const getSatelliteSatelliteId = os
  .route({
    method: 'GET',
    path: '/satellite/{satelliteId}',
    description: 'Returns a satellite.',
    successDescription: 'Success',
  })
  .input(
    type({
      satelliteId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(GetSatelliteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSatellite = os
  .route({
    method: 'GET',
    path: '/satellite',
    description: 'Returns a list of satellites.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9-\/+_.=]+$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
    }),
  )
  .output(ListSatellitesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
