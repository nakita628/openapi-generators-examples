import { os } from '@orpc/server'
import * as z from 'zod'
import { ListSourceLocationsResponseSchema } from '../components'

export const getSourceLocations = os
  .route({
    method: 'GET',
    path: '/sourceLocations',
    description:
      'Lists the source locations for a channel. A source location defines the host server URL, and contains a list of sources.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListSourceLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
