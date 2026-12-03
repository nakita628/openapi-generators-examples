import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyTransitGatewayPrefixListReference = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTransitGatewayPrefixListReference',
    description:
      'Modifies a reference (route) to a prefix list in a specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayRouteTableId: v.string(),
      PrefixListId: v.string(),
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
      Action: v.literal('ModifyTransitGatewayPrefixListReference'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyTransitGatewayPrefixListReference = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyTransitGatewayPrefixListReference',
    description:
      'Modifies a reference (route) to a prefix list in a specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ModifyTransitGatewayPrefixListReference'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
