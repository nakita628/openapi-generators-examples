import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteTransitGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayRouteTable',
    description:
      'Deletes the specified transit gateway route table. You must disassociate the route table from any transit gateway route tables before you can delete it.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayRouteTableId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteTransitGatewayRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayRouteTable',
    description:
      'Deletes the specified transit gateway route table. You must disassociate the route table from any transit gateway route tables before you can delete it.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteTransitGatewayRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
