import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetcitystandard = os
  .route({
    method: 'GET',
    path: '/getcitystandard',
    tags: ['City Data Standardization'],
    summary: 'Gets a city name standard for US and international cities',
    description:
      'Gets a pre-selected city name standard for US and international cities for various permutations of a given city name.',
    successDescription: 'Standardized city name data',
  })
  .input(v.object({ license: v.string(), city: v.string() }))
  .output(v.partial(v.object({ CityStandard: v.string(), Code: v.string(), Credits: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
