import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionEnableVgwRoutePropagation = os
  .route({
    method: 'GET',
    path: '/#Action=EnableVgwRoutePropagation',
    description:
      'Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      GatewayId: v.string(),
      RouteTableId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('EnableVgwRoutePropagation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableVgwRoutePropagation = os
  .route({
    method: 'POST',
    path: '/#Action=EnableVgwRoutePropagation',
    description:
      'Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('EnableVgwRoutePropagation'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
