import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

export const getActionSearchTransitGatewayRoutes = os
  .route({
    method: 'GET',
    path: '/#Action=SearchTransitGatewayRoutes',
    description: 'Searches for routes in the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayRouteTableId: v.string(),
      Filter: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([FilterSchema, v.any()])),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(1000),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('SearchTransitGatewayRoutes'),
      Version: v.literal('2016-11-15'),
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
    v.object({ Action: v.literal('SearchTransitGatewayRoutes'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
