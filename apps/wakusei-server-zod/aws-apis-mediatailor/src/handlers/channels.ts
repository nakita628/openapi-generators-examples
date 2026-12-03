import { os } from '@orpc/server'
import * as z from 'zod'
import { ListChannelsResponseSchema } from '../components'

export const getChannels = os
  .route({
    method: 'GET',
    path: '/channels',
    description:
      'Retrieves information about the channels that are associated with the current AWS account.',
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
  .output(ListChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
