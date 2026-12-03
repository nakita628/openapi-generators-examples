import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionConfirmProductInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ConfirmProductInstance',
    description:
      "Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support.",
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string'),
      ProductCode: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ConfirmProductInstance'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionConfirmProductInstance = os
  .route({
    method: 'POST',
    path: '/#Action=ConfirmProductInstance',
    description:
      "Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ConfirmProductInstance'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
