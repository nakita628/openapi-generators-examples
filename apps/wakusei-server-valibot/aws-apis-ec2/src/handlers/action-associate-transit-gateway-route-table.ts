import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAssociateTransitGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateTransitGatewayRouteTable',
    description:
      'Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayRouteTableId: v.string(),
      TransitGatewayAttachmentId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('AssociateTransitGatewayRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateTransitGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateTransitGatewayRouteTable',
    description:
      'Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('AssociateTransitGatewayRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
