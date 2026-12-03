import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionWithdrawByoipCidr = os
  .route({
    method: 'GET',
    path: '/#Action=WithdrawByoipCidr',
    description:
      '<p>Stops advertising an address range that is provisioned as an address pool.</p> <p>You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>It can take a few minutes before traffic to the specified addresses stops routing to Amazon Web Services because of BGP propagation delays.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Cidr: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('WithdrawByoipCidr'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('WithdrawByoipCidr'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
