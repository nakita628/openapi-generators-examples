import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteTransitGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGateway',
    description: 'Deletes the specified transit gateway.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteTransitGateway'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGateway',
    description: 'Deletes the specified transit gateway.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteTransitGateway'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
