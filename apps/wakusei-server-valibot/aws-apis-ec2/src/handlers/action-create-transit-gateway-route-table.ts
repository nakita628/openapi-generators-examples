import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

export const getActionCreateTransitGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayRouteTable',
    description: 'Creates a route table for the specified transit gateway.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayId: v.string(),
      TagSpecifications: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateTransitGatewayRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayRouteTable',
    description: 'Creates a route table for the specified transit gateway.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('CreateTransitGatewayRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
