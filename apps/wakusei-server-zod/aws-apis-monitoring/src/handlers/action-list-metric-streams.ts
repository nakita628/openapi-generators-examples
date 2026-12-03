import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListMetricStreams = os
  .route({
    method: 'GET',
    path: '/#Action=ListMetricStreams',
    description: 'Returns a list of metric streams in this account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
      Action: z.literal('ListMetricStreams'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListMetricStreams = os
  .route({
    method: 'POST',
    path: '/#Action=ListMetricStreams',
    description: 'Returns a list of metric streams in this account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListMetricStreams'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
