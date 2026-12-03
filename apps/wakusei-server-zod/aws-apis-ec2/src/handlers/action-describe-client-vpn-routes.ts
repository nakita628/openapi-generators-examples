import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeClientVpnRoutes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeClientVpnRoutes',
    description: 'Describes the routes for the specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeClientVpnRoutes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeClientVpnRoutes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeClientVpnRoutes',
    description: 'Describes the routes for the specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeClientVpnRoutes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
