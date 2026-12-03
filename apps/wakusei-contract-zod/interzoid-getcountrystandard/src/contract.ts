import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getGetcountrystandard: oc
    .route({
      method: 'GET',
      path: '/getcountrystandard',
      tags: ['Country Name Standardization'],
      summary: 'Gets country name standard',
      description:
        'Gets a pre-selected country name standard for various permutations of a given country name.',
      successDescription: 'Standardized country name data',
    })
    .input(z.object({ license: z.string(), country: z.string() }))
    .output(
      z.object({
        Code: z.string().exactOptional(),
        CountryStandard: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
      }),
    ),
}
