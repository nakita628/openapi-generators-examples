import { os } from '@orpc/server'
import { type } from 'arktype'
import { InventoryCoverageMetadataSchema, InventoryCoverageSchema } from '../components'

export const getInventoryCoverage = os
  .route({
    method: 'GET',
    path: '/inventory_coverage',
    tags: ['Inventory Level'],
    summary: 'Create an inventory coverage request',
    description:
      'Creates an inventory coverage request. If locality, npa or national_destination_code is used in groupBy, and no region or locality filters are used, the whole paginated set is returned.',
    successDescription: 'Successful response with a list of inventory coverage levels',
  })
  .input(
    type({
      'filter[npa]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Filter by npa'),
      'filter[nxx]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Filter by nxx'),
      'filter[administrative_area]?': type('string').describe('Filter by administrative area'),
      'filter[number_type]?': type("'did' | 'toll-free'").describe('Filter by number type'),
      'filter[phone_number_type]?': type(
        "'local' | 'toll_free' | 'national' | 'mobile' | 'landline' | 'shared_cost'",
      ).describe('Filter by phone number type'),
      'filter[country_code]?': type("'US' | 'CA' | 'GB'").describe(
        'Filter by country. Defaults to US',
      ),
      'filter[count]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include count in the result'),
      'filter[groupBy]': type(
        "'rate_center' | 'locality' | 'npa' | 'national_destination_code' | 'nxx'",
      ).describe('Filter to group results'),
    }),
  )
  .output(
    type({
      'data?': type(InventoryCoverageSchema).array(),
      'meta?': InventoryCoverageMetadataSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
