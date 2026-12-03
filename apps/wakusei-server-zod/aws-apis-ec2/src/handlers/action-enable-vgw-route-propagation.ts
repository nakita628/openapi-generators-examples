import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionEnableVgwRoutePropagation = os
  .route({
    method: 'GET',
    path: '/#Action=EnableVgwRoutePropagation',
    description:
      'Enables a virtual private gateway (VGW) to propagate routes to the specified route table of a VPC.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      GatewayId: z.string(),
      RouteTableId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('EnableVgwRoutePropagation'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('EnableVgwRoutePropagation'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
