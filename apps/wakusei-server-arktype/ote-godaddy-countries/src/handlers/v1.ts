import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArrayOfCountrySchema, ArrayOfCountrySummarySchema } from '../components'

export const getV1Countries = os
  .route({
    method: 'GET',
    path: '/v1/countries',
    tags: ['v1'],
    summary: 'Retrieves summary country information for the provided marketId and filters',
    description: 'Authorization is not required',
    successDescription: 'Request was successful',
  })
  .input(
    type({
      marketId: type('string'),
      'regionTypeId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'regionName?': type('string'),
      'sort?': type("'key' | 'label'"),
      'order?': type("'ascending' | 'descending'"),
    }),
  )
  .output(ArrayOfCountrySummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1CountriesCountryKey = os
  .route({
    method: 'GET',
    path: '/v1/countries/{countryKey}',
    tags: ['v1'],
    summary: 'Retrieves country and summary state information for provided countryKey',
    description: 'Authorization is not required',
    successDescription: 'Request was successful',
  })
  .input(
    type({
      countryKey: type('string'),
      marketId: type('string'),
      'sort?': type("'key' | 'label'"),
      'order?': type("'ascending' | 'descending'"),
    }),
  )
  .output(ArrayOfCountrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
