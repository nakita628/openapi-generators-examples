import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteSubnet = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSubnet',
    description:
      'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SubnetId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteSubnet'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSubnet = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSubnet',
    description:
      'Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteSubnet'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
