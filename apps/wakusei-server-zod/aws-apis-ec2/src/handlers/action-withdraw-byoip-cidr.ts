import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionWithdrawByoipCidr = os
  .route({
    method: 'GET',
    path: '/#Action=WithdrawByoipCidr',
    description:
      '<p>Stops advertising an address range that is provisioned as an address pool.</p> <p>You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time.</p> <p>It can take a few minutes before traffic to the specified addresses stops routing to Amazon Web Services because of BGP propagation delays.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Cidr: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('WithdrawByoipCidr'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('WithdrawByoipCidr'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
