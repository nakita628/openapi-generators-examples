import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTransitGatewayPrefixListReference = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayPrefixListReference',
    description:
      'Deletes a reference (route) to a prefix list in a specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayRouteTableId: type('string'),
      PrefixListId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTransitGatewayPrefixListReference'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayPrefixListReference = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayPrefixListReference',
    description:
      'Deletes a reference (route) to a prefix list in a specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'DeleteTransitGatewayPrefixListReference'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
