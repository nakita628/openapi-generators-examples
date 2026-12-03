import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionResetImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetImageAttribute',
    description: 'Resets an attribute of an AMI to its default value.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Attribute: v.literal('launchPermission'),
      ImageId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ResetImageAttribute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetImageAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ResetImageAttribute',
    description: 'Resets an attribute of an AMI to its default value.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ResetImageAttribute'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
