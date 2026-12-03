import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisableVgwRoutePropagation = os
  .route({
    method: 'GET',
    path: '/#Action=DisableVgwRoutePropagation',
    description:
      'Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC.',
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
      Action: v.literal('DisableVgwRoutePropagation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableVgwRoutePropagation = os
  .route({
    method: 'POST',
    path: '/#Action=DisableVgwRoutePropagation',
    description:
      'Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DisableVgwRoutePropagation'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
