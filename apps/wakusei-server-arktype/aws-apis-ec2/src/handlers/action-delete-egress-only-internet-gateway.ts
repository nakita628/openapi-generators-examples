import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteEgressOnlyInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEgressOnlyInternetGateway',
    description: 'Deletes an egress-only internet gateway.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      EgressOnlyInternetGatewayId: type('string'),
      Action: type("'DeleteEgressOnlyInternetGateway'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteEgressOnlyInternetGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteEgressOnlyInternetGateway',
    description: 'Deletes an egress-only internet gateway.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteEgressOnlyInternetGateway'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
