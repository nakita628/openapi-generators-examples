import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetweatherzipcode = os
  .route({
    method: 'GET',
    path: '/getweatherzipcode',
    tags: ['Weather by Zip Code'],
    summary: 'Gets current weather information for a US zip code',
    description: 'Use a US zip code to retrieve current weather information',
    successDescription: 'Current weather information for zip code',
  })
  .input(v.object({ license: v.string(), zip: v.string() }))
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
