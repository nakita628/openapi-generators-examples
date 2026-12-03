import { os } from '@orpc/server'
import { type } from 'arktype'
import { InlineResponse200Schema } from '../components'

export const getV1 = os
  .route({
    method: 'GET',
    path: '/v1/',
    description: 'Retrieve the location of an IP address',
    successDescription: 'Location of geolocated IP',
  })
  .input(
    type({ api_key: type('string'), 'ip_address?': type('string'), 'fields?': type('string') }),
  )
  .output(InlineResponse200Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
