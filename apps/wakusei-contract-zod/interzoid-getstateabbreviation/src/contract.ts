import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getGetstateabbreviation: oc
    .route({
      method: 'GET',
      path: '/getstateabbreviation',
      tags: ['State Data Standardization'],
      summary: 'Gets a two-letter abbreviation for a state or province name data',
      description:
        'Gets a two-letter abbreviation for a state or province given a permutation of state or province data.',
      successDescription: 'State (or province) standardized two-letter abbreviation',
    })
    .input(z.object({ license: z.string(), state: z.string() }))
    .output(
      z.object({
        Abbreviation: z.string().exactOptional(),
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        State: z.string().exactOptional(),
      }),
    ),
}
