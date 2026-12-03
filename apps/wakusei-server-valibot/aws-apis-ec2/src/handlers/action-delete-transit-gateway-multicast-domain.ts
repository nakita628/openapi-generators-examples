import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteTransitGatewayMulticastDomain = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayMulticastDomain',
    description: 'Deletes the specified transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayMulticastDomainId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteTransitGatewayMulticastDomain'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayMulticastDomain = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayMulticastDomain',
    description: 'Deletes the specified transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteTransitGatewayMulticastDomain'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
