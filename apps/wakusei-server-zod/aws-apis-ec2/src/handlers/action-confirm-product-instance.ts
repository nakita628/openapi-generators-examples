import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionConfirmProductInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ConfirmProductInstance',
    description:
      "Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string(),
      ProductCode: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ConfirmProductInstance'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionConfirmProductInstance = os
  .route({
    method: 'POST',
    path: '/#Action=ConfirmProductInstance',
    description:
      "Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support.",
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ConfirmProductInstance'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
