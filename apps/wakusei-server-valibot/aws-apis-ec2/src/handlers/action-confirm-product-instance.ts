import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionConfirmProductInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ConfirmProductInstance',
    description:
      "Determines whether a product code is associated with an instance. This action can only be used by the owner of the product code. It is useful when a product code owner must verify whether another user's instance is eligible for support.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.string(),
      ProductCode: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ConfirmProductInstance'),
      Version: v.literal('2016-11-15'),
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
    v.object({ Action: v.literal('ConfirmProductInstance'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
