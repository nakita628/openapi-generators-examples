import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionSearchTransitGatewayRoutes = os
  .route({
    method: 'GET',
    path: '/#Action=SearchTransitGatewayRoutes',
    description: 'Searches for routes in the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      Filter: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(FilterSchema, z.any())),
      ),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('SearchTransitGatewayRoutes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSearchTransitGatewayRoutes = os
  .route({
    method: 'POST',
    path: '/#Action=SearchTransitGatewayRoutes',
    description: 'Searches for routes in the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('SearchTransitGatewayRoutes'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
