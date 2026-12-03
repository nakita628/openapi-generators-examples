import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getGetcountrymatch: oc
    .route({
      method: 'GET',
      path: '/getcountrymatch',
      tags: ['Country Match Similarity Key'],
      summary: 'Gets a similarity key for matching purposes for country name data',
      description: 'Gets a similarity key to use for matching purposes for country name data',
      successDescription: 'Generated similarity key for country name data',
    })
    .input(z.object({ license: z.string(), country: z.string() }))
    .output(
      z.object({
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        Simkey: z.string().exactOptional(),
      }),
    ),
}
