import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteTransitGatewayConnect = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayConnect',
    description:
      'Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayAttachmentId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteTransitGatewayConnect'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayConnect = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayConnect',
    description:
      'Deletes the specified Connect attachment. You must first delete any Connect peers for the attachment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteTransitGatewayConnect'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
