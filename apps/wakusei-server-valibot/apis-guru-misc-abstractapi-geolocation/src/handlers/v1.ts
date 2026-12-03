import { os } from '@orpc/server'
import * as v from 'valibot'
import { InlineResponse200Schema } from '../components'

export const getV1 = os
  .route({
    method: 'GET',
    path: '/v1/',
    description: 'Retrieve the location of an IP address',
    successDescription: 'Location of geolocated IP',
  })
  .input(
    v.object({
      api_key: v.string(),
      ip_address: v.optional(v.pipe(v.string(), v.metadata({ examples: ['195.154.25.40'] }))),
      fields: v.optional(v.pipe(v.string(), v.metadata({ examples: ['country,city,timezone'] }))),
    }),
  )
  .output(InlineResponse200Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
