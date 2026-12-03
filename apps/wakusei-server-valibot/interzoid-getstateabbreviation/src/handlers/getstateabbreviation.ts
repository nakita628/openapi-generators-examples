import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetstateabbreviation = os
  .route({
    method: 'GET',
    path: '/getstateabbreviation',
    tags: ['State Data Standardization'],
    summary: 'Gets a two-letter abbreviation for a state or province name data',
    description:
      'Gets a two-letter abbreviation for a state or province given a permutation of state or province data.',
    successDescription: 'State (or province) standardized two-letter abbreviation',
  })
  .input(v.object({ license: v.string(), state: v.string() }))
  .output(
    v.partial(
      v.object({
        Abbreviation: v.string(),
        Code: v.string(),
        Credits: v.string(),
        State: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
