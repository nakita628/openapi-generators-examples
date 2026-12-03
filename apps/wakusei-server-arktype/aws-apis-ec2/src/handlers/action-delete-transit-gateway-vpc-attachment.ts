import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTransitGatewayVpcAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayVpcAttachment',
    description: 'Deletes the specified VPC attachment.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayAttachmentId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTransitGatewayVpcAttachment'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayVpcAttachment = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayVpcAttachment',
    description: 'Deletes the specified VPC attachment.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DeleteTransitGatewayVpcAttachment'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
