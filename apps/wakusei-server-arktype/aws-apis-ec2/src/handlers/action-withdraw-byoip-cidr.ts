import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionWithdrawByoipCidr = os
  .route({
    method: 'GET',
    path: '/#Action=WithdrawByoipCidr',
    description:
      '<p>Stops advertising an address range that is provisioned as an address pool.</p> <p>You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>It can take a few minutes before traffic to the specified addresses stops routing to Amazon Web Services because of BGP propagation delays.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Cidr: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'WithdrawByoipCidr'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionWithdrawByoipCidr = os
  .route({
    method: 'POST',
    path: '/#Action=WithdrawByoipCidr',
    description:
      '<p>Stops advertising an address range that is provisioned as an address pool.</p> <p>You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>It can take a few minutes before traffic to the specified addresses stops routing to Amazon Web Services because of BGP propagation delays.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'WithdrawByoipCidr'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
