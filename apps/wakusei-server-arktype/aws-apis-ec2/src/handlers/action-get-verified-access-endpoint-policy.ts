import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetVerifiedAccessEndpointPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=GetVerifiedAccessEndpointPolicy',
    description: 'Get the Verified Access policy associated with the endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessEndpointId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'GetVerifiedAccessEndpointPolicy'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetVerifiedAccessEndpointPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=GetVerifiedAccessEndpointPolicy',
    description: 'Get the Verified Access policy associated with the endpoint.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetVerifiedAccessEndpointPolicy'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
