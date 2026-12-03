import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetweather = os
  .route({
    method: 'GET',
    path: '/getweather',
    tags: ['Weather by City and State'],
    summary: 'Gets current weather information for a US city and state',
    description: 'Use city and state to retrieve current US weather information.',
    successDescription: 'Current weather information for a US city',
  })
  .input(type({ license: type('string'), city: type('string'), state: type('string') }))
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
