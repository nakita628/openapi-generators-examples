import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyTransitGatewayPrefixListReference = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTransitGatewayPrefixListReference',
    description:
      'Modifies a reference (route) to a prefix list in a specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayRouteTableId: type('string'),
      PrefixListId: type('string'),
      'TransitGatewayAttachmentId?': type('string'),
      'Blackhole?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyTransitGatewayPrefixListReference'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'ModifyTransitGatewayPrefixListReference'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
