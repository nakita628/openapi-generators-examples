import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetcountrystandard = os
  .route({
    method: 'GET',
    path: '/getcountrystandard',
    tags: ['Country Name Standardization'],
    summary: 'Gets country name standard',
    description:
      'Gets a pre-selected country name standard for various permutations of a given country name.',
    successDescription: 'Standardized country name data',
  })
  .input(v.object({ license: v.string(), country: v.string() }))
  .output(
    v.partial(v.object({ Code: v.string(), CountryStandard: v.string(), Credits: v.string() })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
