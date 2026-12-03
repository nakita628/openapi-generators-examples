import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ license: z.string(), fullname: z.string() }))
  .output(
    z.object({
      Code: z.string().exactOptional(),
      Credits: z.string().exactOptional(),
      Simkey: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
