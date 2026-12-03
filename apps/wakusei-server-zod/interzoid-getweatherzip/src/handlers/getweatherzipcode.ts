import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetweatherzipcode = os
  .route({
    method: 'GET',
    path: '/getweatherzipcode',
    tags: ['Weather by Zip Code'],
    summary: 'Gets current weather information for a US zip code',
    description: 'Use a US zip code to retrieve current weather information',
    successDescription: 'Current weather information for zip code',
  })
  .input(z.object({ license: z.string(), zip: z.string() }))
  .output(
    z.object({
      City: z.string().exactOptional(),
      Code: z.string().exactOptional(),
      Credits: z.string().exactOptional(),
      RelativeHumidity: z.string().exactOptional(),
      State: z.string().exactOptional(),
      TempC: z.string().exactOptional(),
      TempF: z.string().exactOptional(),
      VisibilityMiles: z.string().exactOptional(),
      Weather: z.string().exactOptional(),
      WindDir: z.string().exactOptional(),
      WindMPH: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
