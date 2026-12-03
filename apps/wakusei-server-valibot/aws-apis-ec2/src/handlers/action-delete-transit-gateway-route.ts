import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteTransitGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayRoute',
    description: 'Deletes the specified route from the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayRouteTableId: v.string(),
      DestinationCidrBlock: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteTransitGatewayRoute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayRoute',
    description: 'Deletes the specified route from the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteTransitGatewayRoute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
