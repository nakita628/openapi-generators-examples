import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetweatherzipcode = os
  .route({
    method: 'GET',
    path: '/getweatherzipcode',
    tags: ['Weather by Zip Code'],
    summary: 'Gets current weather information for a US zip code',
    description: 'Use a US zip code to retrieve current weather information',
    successDescription: 'Current weather information for zip code',
  })
  .input(type({ license: type('string'), zip: type('string') }))
  .output(
    type({
      'City?': 'string',
      'Code?': 'string',
      'Credits?': 'string',
      'RelativeHumidity?': 'string',
      'State?': 'string',
      'TempC?': 'string',
      'TempF?': 'string',
      'VisibilityMiles?': 'string',
      'Weather?': 'string',
      'WindDir?': 'string',
      'WindMPH?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
