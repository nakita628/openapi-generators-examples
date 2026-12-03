import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getGetcitymatch: oc
    .route({
      method: 'GET',
      path: '/getcitymatch',
      tags: ['City Name Similarity Key'],
      summary: 'Gets a similarity key for matching purposes for city name data',
      description: 'Gets a similarity key for matching purposes for city name data.',
      successDescription: 'Generated similarity key for city name data',
    })
    .input(z.object({ license: z.string(), city: z.string() }))
    .output(
      z.object({
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        Simkey: z.string().exactOptional(),
      }),
    ),
}
