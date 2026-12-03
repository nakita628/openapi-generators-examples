import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisableVgwRoutePropagation = os
  .route({
    method: 'GET',
    path: '/#Action=DisableVgwRoutePropagation',
    description:
      'Disables a virtual private gateway (VGW) from propagating routes to a specified route table of a VPC.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GatewayId: z.string(),
      RouteTableId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DisableVgwRoutePropagation'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('DisableVgwRoutePropagation'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
