import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisableTransitGatewayRouteTablePropagation = os
  .route({
    method: 'GET',
    path: '/#Action=DisableTransitGatewayRouteTablePropagation',
    description:
      'Disables the specified resource attachment from propagating routes to the specified propagation route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayRouteTableId: v.string(),
      TransitGatewayAttachmentId: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      TransitGatewayRouteTableAnnouncementId: v.optional(v.string()),
      Action: v.literal('DisableTransitGatewayRouteTablePropagation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableTransitGatewayRouteTablePropagation = os
  .route({
    method: 'POST',
    path: '/#Action=DisableTransitGatewayRouteTablePropagation',
    description:
      'Disables the specified resource attachment from propagating routes to the specified propagation route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DisableTransitGatewayRouteTablePropagation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
