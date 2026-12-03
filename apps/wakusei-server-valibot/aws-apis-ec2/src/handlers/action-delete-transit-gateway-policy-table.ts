import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteTransitGatewayPolicyTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayPolicyTable',
    description: 'Deletes the specified transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayPolicyTableId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteTransitGatewayPolicyTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayPolicyTable = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayPolicyTable',
    description: 'Deletes the specified transit gateway policy table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteTransitGatewayPolicyTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
