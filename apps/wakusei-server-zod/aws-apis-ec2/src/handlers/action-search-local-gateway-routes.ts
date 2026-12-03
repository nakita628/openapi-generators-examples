import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionSearchLocalGatewayRoutes = os
  .route({
    method: 'GET',
    path: '/#Action=SearchLocalGatewayRoutes',
    description: 'Searches for routes in the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LocalGatewayRouteTableId: z.string(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('SearchLocalGatewayRoutes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSearchLocalGatewayRoutes = os
  .route({
    method: 'POST',
    path: '/#Action=SearchLocalGatewayRoutes',
    description: 'Searches for routes in the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('SearchLocalGatewayRoutes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
