import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeDBProxyTargets = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDBProxyTargets',
    description:
      'Returns information about <code>DBProxyTarget</code> objects. This API supports pagination.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBProxyName: z.string(),
      TargetGroupName: z.string().exactOptional(),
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
      Action: z.literal('DescribeDBProxyTargets'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDBProxyTargets = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDBProxyTargets',
    description:
      'Returns information about <code>DBProxyTarget</code> objects. This API supports pagination.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeDBProxyTargets'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
