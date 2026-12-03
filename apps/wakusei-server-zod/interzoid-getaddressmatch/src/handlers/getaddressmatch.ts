import { os } from '@orpc/server'
import * as z from 'zod'

export const getGetaddressmatch = os
  .route({
    method: 'GET',
    path: '/getaddressmatch',
    tags: ['Street Address Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for address data',
    description: 'Gets a similarity key for matching purposes for street address data\n',
    successDescription: 'Generated similarity key for address data',
  })
  .input(z.object({ license: z.string(), address: z.string() }))
  .output(
    z.object({
      Code: z.string().exactOptional(),
      Credits: z.string().exactOptional(),
      Simkey: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
