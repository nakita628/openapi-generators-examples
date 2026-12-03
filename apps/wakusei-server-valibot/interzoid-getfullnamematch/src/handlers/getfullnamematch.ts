import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetfullnamematch = os
  .route({
    method: 'GET',
    path: '/getfullnamematch',
    tags: ['Full Name Match Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for full name data',
    description:
      'Gets a similarity key for matching purposes for full name data, where first and last name are part of the same field.',
    successDescription: 'Generated similarity key for full name data',
  })
  .input(v.object({ license: v.string(), fullname: v.string() }))
  .output(v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
