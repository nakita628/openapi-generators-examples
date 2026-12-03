import { os } from '@orpc/server'
import { type } from 'arktype'

export const getHelpCountries = os
  .route({
    method: 'GET',
    path: '/help/countries',
    tags: ['Help'],
    summary: 'getListOfCountries',
    description: 'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country.',
    successDescription:
      'Get name name, alpha-2, alpha-3 code, latitude and longitude for every country',
  })
  .input(type({ 'format?': type("'json' | 'xml'") }))
  .output(
    type(
      type({
        'alpha-2-code?': 'string',
        'alpha-3-code?': 'string',
        'latitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'longitude?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'name?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
