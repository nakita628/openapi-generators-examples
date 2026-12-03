import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteCustomerGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCustomerGateway',
    description:
      'Deletes the specified customer gateway. You must delete the VPN connection before you can delete the customer gateway.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CustomerGatewayId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteCustomerGateway'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('DeleteCustomerGateway'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
