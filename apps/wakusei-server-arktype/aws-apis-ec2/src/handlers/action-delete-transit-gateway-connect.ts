import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTransitGatewayConnect = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayConnect',
    description:
      'Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayAttachmentId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTransitGatewayConnect'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayConnect = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayConnect',
    description:
      'Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTransitGatewayConnect'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
