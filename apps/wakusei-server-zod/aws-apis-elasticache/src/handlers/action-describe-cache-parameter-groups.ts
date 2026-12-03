import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeCacheParameterGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCacheParameterGroups',
    description:
      'Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheParameterGroupName: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeCacheParameterGroups'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCacheParameterGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCacheParameterGroups',
    description:
      'Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeCacheParameterGroups'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
