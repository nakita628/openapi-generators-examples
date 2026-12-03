import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeCacheParameters = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCacheParameters',
    description: 'Returns the detailed parameter list for a particular cache parameter group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheParameterGroupName: z.string(),
      Source: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeCacheParameters'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCacheParameters = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCacheParameters',
    description: 'Returns the detailed parameter list for a particular cache parameter group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeCacheParameters'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
