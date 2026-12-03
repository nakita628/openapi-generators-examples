import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyIpamScope = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyIpamScope',
    description: 'Modify an IPAM scope.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      IpamScopeId: v.string(),
      Description: v.optional(v.string()),
      Action: v.literal('ModifyIpamScope'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyIpamScope = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyIpamScope',
    description: 'Modify an IPAM scope.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyIpamScope'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
