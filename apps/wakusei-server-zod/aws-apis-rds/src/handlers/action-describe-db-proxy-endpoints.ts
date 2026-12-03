import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeDBProxyEndpoints = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDBProxyEndpoints',
    description: 'Returns information about DB proxy endpoints.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBProxyName: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .min(1)
        .max(63)
        .exactOptional(),
      DBProxyEndpointName: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
        .min(1)
        .max(63)
        .exactOptional(),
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
      Action: z.literal('DescribeDBProxyEndpoints'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDBProxyEndpoints = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDBProxyEndpoints',
    description: 'Returns information about DB proxy endpoints.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeDBProxyEndpoints'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
