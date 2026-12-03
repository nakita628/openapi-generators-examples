import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionReplaceTransitGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceTransitGatewayRoute',
    description: 'Replaces the specified route in the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DestinationCidrBlock: v.string(),
      TransitGatewayRouteTableId: v.string(),
      TransitGatewayAttachmentId: v.optional(v.string()),
      Blackhole: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ReplaceTransitGatewayRoute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReplaceTransitGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=ReplaceTransitGatewayRoute',
    description: 'Replaces the specified route in the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('ReplaceTransitGatewayRoute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
