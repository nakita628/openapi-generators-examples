import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeCacheEngineVersions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeCacheEngineVersions',
    description: 'Returns a list of the available cache engines and their versions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Engine: z.string().exactOptional(),
      EngineVersion: z.string().exactOptional(),
      CacheParameterGroupFamily: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      DefaultOnly: z.stringbool().exactOptional(),
      Action: z.literal('DescribeCacheEngineVersions'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeCacheEngineVersions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeCacheEngineVersions',
    description: 'Returns a list of the available cache engines and their versions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeCacheEngineVersions'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
