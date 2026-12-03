import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteEgressOnlyInternetGateway = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEgressOnlyInternetGateway',
    description: 'Deletes an egress-only internet gateway.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      EgressOnlyInternetGatewayId: z.string(),
      Action: z.literal('DeleteEgressOnlyInternetGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteEgressOnlyInternetGateway = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteEgressOnlyInternetGateway',
    description: 'Deletes an egress-only internet gateway.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteEgressOnlyInternetGateway'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
