import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ArrayOfCountrySchema, ArrayOfCountrySummarySchema } from './components'

export const contract = {
  getV1Countries: oc
    .route({
      method: 'GET',
      path: '/v1/countries',
      tags: ['v1'],
      summary: 'Retrieves summary country information for the provided marketId and filters',
      description: 'Authorization is not required',
      successDescription: 'Request was successful',
    })
    .input(
      z.object({
        marketId: z.string(),
        regionTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        regionName: z.string().exactOptional(),
        sort: z.enum(['key', 'label']).default('key').exactOptional(),
        order: z.enum(['ascending', 'descending']).default('ascending').exactOptional(),
      }),
    )
    .output(ArrayOfCountrySummarySchema),
  getV1CountriesCountryKey: oc
    .route({
      method: 'GET',
      path: '/v1/countries/{countryKey}',
      tags: ['v1'],
      summary: 'Retrieves country and summary state information for provided countryKey',
      description: 'Authorization is not required',
      successDescription: 'Request was successful',
    })
    .input(
      z.object({
        countryKey: z.string(),
        marketId: z.string(),
        sort: z.enum(['key', 'label']).default('key').exactOptional(),
        order: z.enum(['ascending', 'descending']).default('ascending').exactOptional(),
      }),
    )
    .output(ArrayOfCountrySchema),
}
