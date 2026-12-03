import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisableVgwRoutePropagation = os
  .route({
    method: 'GET',
    path: '/#Action=DisableVgwRoutePropagation',
    description:
      'Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC.',
    successDescription: 'Success',
  })
  .input(
    type({
      GatewayId: type('string'),
      RouteTableId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DisableVgwRoutePropagation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableVgwRoutePropagation = os
  .route({
    method: 'POST',
    path: '/#Action=DisableVgwRoutePropagation',
    description:
      'Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DisableVgwRoutePropagation'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
