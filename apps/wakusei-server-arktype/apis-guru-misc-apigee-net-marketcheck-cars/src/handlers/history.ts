import { os } from '@orpc/server'
import { type } from 'arktype'
import { HistoricalListingSchema } from '../components'

export const getHistoryCarUkVrm = os
  .route({
    method: 'GET',
    path: '/history/car/uk/{vrm}',
    tags: ['Cars History API'],
    summary: 'Get a cars online listing history',
    description:
      'The history API returns online listing history for a car identified by its VRM. History listings are sorted in the descending order of the listing date / last seen date',
    successDescription: 'Online listing history for the given vrm',
  })
  .input(
    type({
      vrm: type('string'),
      'api_key?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_duplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
    }),
  )
  .output(type(HistoricalListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHistoryCarVin = os
  .route({
    method: 'GET',
    path: '/history/car/{vin}',
    tags: ['Cars History API'],
    summary: 'Get a cars online listing history',
    description:
      'The history API returns online listing history for a car identified by its VIN. History listings are sorted in the descending order of the listing date / last seen date',
    successDescription: 'Online listing history for the given vin',
  })
  .input(
    type({
      vin: type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
      'api_key?': type('string'),
      'fields?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_duplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': type("'asc' | 'desc' | 'ASC' | 'DESC'"),
    }),
  )
  .output(type(HistoricalListingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
