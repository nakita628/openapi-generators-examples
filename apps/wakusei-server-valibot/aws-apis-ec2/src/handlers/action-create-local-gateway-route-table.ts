import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

export const getActionCreateLocalGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLocalGatewayRouteTable',
    description: ' Creates a local gateway route table. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LocalGatewayId: v.string(),
      Mode: v.optional(v.picklist(['direct-vpc-routing', 'coip'])),
      TagSpecification: v.optional(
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
      Action: v.literal('CreateLocalGatewayRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLocalGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLocalGatewayRouteTable',
    description: ' Creates a local gateway route table. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('CreateLocalGatewayRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
