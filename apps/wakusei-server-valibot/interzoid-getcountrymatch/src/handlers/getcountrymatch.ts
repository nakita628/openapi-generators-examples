import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetcountrymatch = os
  .route({
    method: 'GET',
    path: '/getcountrymatch',
    tags: ['Country Match Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for country name data',
    description: 'Gets a similarity key to use for matching purposes for country name data',
    successDescription: 'Generated similarity key for country name data',
  })
  .input(v.object({ license: v.string(), country: v.string() }))
  .output(v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
