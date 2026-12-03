import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetweather = os
  .route({
    method: 'GET',
    path: '/getweather',
    tags: ['Weather by City and State'],
    summary: 'Gets current weather information for a US city and state',
    description: 'Use city and state to retrieve current US weather information.',
    successDescription: 'Current weather information for a US city',
  })
  .input(v.object({ license: v.string(), city: v.string(), state: v.string() }))
  .output(
    v.partial(
      v.object({
        City: v.string(),
        Code: v.string(),
        Credits: v.string(),
        RelativeHumidity: v.string(),
        State: v.string(),
        TempC: v.string(),
        TempF: v.string(),
        VisibilityMiles: v.string(),
        Weather: v.string(),
        WindDir: v.string(),
        WindMPH: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
