import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getGetcitystandard: oc
    .route({
      method: 'GET',
      path: '/getcitystandard',
      tags: ['City Data Standardization'],
      summary: 'Gets a city name standard for US and international cities',
      description:
        'Gets a pre-selected city name standard for US and international cities for various permutations of a given city name.',
      successDescription: 'Standardized city name data',
    })
    .input(z.object({ license: z.string(), city: z.string() }))
    .output(
      z.object({
        CityStandard: z.string().exactOptional(),
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
      }),
    ),
}
