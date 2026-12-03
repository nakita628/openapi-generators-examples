import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteCustomerGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCustomerGateway',
    description:
      'Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CustomerGatewayId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteCustomerGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteCustomerGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteCustomerGateway',
    description:
      'Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteCustomerGateway'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
