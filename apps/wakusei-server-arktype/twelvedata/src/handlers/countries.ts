import { os } from '@orpc/server'
import { GetCountries200ResponseSchema } from '../components'

export const getCountries = os
  .route({
    method: 'GET',
    path: '/countries',
    tags: ['reference_data'],
    summary: 'Countries',
    description:
      'The countries endpoint provides a comprehensive list of countries, including their ISO codes, official names, capitals, and currencies. This data is essential for applications requiring accurate country information for tasks such as localization, currency conversion, or geographic analysis.',
  })
  .output(GetCountries200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
