import { os } from '@orpc/server'
import * as z from 'zod'
import { InlineResponse200Schema } from '../components'

export const getV1 = os
  .route({
    method: 'GET',
    path: '/v1/',
    description: 'Retrieve the location of an IP address',
    successDescription: 'Location of geolocated IP',
  })
  .input(
    z.object({
      api_key: z.string(),
      ip_address: z
        .string()
        .meta({ examples: ['195.154.25.40'] })
        .exactOptional(),
      fields: z
        .string()
        .meta({ examples: ['country,city,timezone'] })
        .exactOptional(),
    }),
  )
  .output(InlineResponse200Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
