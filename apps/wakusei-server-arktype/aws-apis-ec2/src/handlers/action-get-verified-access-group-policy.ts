import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetVerifiedAccessGroupPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=GetVerifiedAccessGroupPolicy',
    description: 'Shows the contents of the Verified Access policy associated with the group.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessGroupId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'GetVerifiedAccessGroupPolicy'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetVerifiedAccessGroupPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=GetVerifiedAccessGroupPolicy',
    description: 'Shows the contents of the Verified Access policy associated with the group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetVerifiedAccessGroupPolicy'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
