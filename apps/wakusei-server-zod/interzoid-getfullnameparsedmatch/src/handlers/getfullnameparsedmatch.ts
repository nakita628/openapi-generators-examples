import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ license: z.string(), firstname: z.string(), lastname: z.string() }))
  .output(
    z.object({
      Code: z.string().exactOptional(),
      Credits: z.string().exactOptional(),
      Simkey: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
