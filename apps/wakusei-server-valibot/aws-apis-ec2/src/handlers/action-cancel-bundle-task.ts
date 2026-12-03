import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCancelBundleTask = os
  .route({
    method: 'GET',
    path: '/#Action=CancelBundleTask',
    description: 'Cancels a bundling operation for an instance store-backed Windows instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      BundleId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CancelBundleTask'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCancelBundleTask = os
  .route({
    method: 'POST',
    path: '/#Action=CancelBundleTask',
    description: 'Cancels a bundling operation for an instance store-backed Windows instance.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CancelBundleTask'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
