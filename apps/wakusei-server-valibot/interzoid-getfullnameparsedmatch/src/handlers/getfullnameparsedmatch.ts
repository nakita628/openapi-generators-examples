import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGetfullnameparsedmatch = os
  .route({
    method: 'GET',
    path: '/getfullnameparsedmatch',
    tags: ['Full Name Parsed Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for parsed full name data',
    description:
      'Gets a similarity key for matching purposes for parsed full name data, where the first name and last name are split into separate fields in the source data rather than combined.',
    successDescription: 'Generated similarity key for parsed full name data',
  })
  .input(v.object({ license: v.string(), firstname: v.string(), lastname: v.string() }))
  .output(v.partial(v.object({ Code: v.string(), Credits: v.string(), Simkey: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
