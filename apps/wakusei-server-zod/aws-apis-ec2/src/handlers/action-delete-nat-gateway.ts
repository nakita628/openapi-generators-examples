import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteNatGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNatGateway',
    description:
      'Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      NatGatewayId: z.string(),
      Action: z.literal('DeleteNatGateway'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('DeleteNatGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
