import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetweather = os
  .route({
    method: 'GET',
    path: '/getweather',
    tags: ['Weather by City and State'],
    summary: 'Gets current weather information for a US city and state',
    description: 'Use city and state to retrieve current US weather information.',
    successDescription: 'Current weather information for a US city',
  })
  .input(z.object({ license: z.string(), city: z.string(), state: z.string() }))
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
