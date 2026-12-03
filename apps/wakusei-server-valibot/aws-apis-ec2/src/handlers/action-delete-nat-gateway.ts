import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteNatGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNatGateway',
    description:
      'Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NatGatewayId: v.string(),
      Action: v.literal('DeleteNatGateway'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNatGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNatGateway',
    description:
      'Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteNatGateway'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
