import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTransitGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGateway',
    description: 'Deletes the specified transit gateway.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTransitGateway'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGateway',
    description: 'Deletes the specified transit gateway.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTransitGateway'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
