import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeDBProxies = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDBProxies',
    description: 'Returns information about DB proxies.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBProxyName: z.string().exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(20).max(100),
        )
        .exactOptional(),
      Action: z.literal('DescribeDBProxies'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDBProxies = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDBProxies',
    description: 'Returns information about DB proxies.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeDBProxies'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
