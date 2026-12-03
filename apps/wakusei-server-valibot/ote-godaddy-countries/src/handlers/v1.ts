import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      marketId: v.string(),
      regionTypeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      regionName: v.optional(v.string()),
      sort: v.optional(v.optional(v.picklist(['key', 'label']), 'key')),
      order: v.optional(v.optional(v.picklist(['ascending', 'descending']), 'ascending')),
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
    v.object({
      countryKey: v.string(),
      marketId: v.string(),
      sort: v.optional(v.optional(v.picklist(['key', 'label']), 'key')),
      order: v.optional(v.optional(v.picklist(['ascending', 'descending']), 'ascending')),
    }),
  )
  .output(ArrayOfCountrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
