import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetcitymatch = os
  .route({
    method: 'GET',
    path: '/getcitymatch',
    tags: ['City Name Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for city name data',
    description: 'Gets a similarity key for matching purposes for city name data.',
    successDescription: 'Generated similarity key for city name data',
  })
  .input(v.object({ license: v.string(), city: v.string() }))
  .output(v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
