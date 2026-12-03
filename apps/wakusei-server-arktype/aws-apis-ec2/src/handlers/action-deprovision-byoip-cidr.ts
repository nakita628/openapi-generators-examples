import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeprovisionByoipCidr = os
  .route({
    method: 'GET',
    path: '/#Action=DeprovisionByoipCidr',
    description:
      '<p>Releases the specified address range that you provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool.</p> <p>Before you can release an address range, you must stop advertising it using <a>WithdrawByoipCidr</a> and you must not have any IP addresses allocated from its address range.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Cidr: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeprovisionByoipCidr'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeprovisionByoipCidr = os
  .route({
    method: 'POST',
    path: '/#Action=DeprovisionByoipCidr',
    description:
      '<p>Releases the specified address range that you provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool.</p> <p>Before you can release an address range, you must stop advertising it using <a>WithdrawByoipCidr</a> and you must not have any IP addresses allocated from its address range.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeprovisionByoipCidr'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
