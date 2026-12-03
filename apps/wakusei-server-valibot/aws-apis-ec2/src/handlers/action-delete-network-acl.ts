import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteNetworkAcl = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkAcl',
    description:
      "Deletes the specified network ACL. You can't delete the ACL if it's associated with any subnets. You can't delete the default network ACL.",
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
      NetworkAclId: v.string(),
      Action: v.literal('DeleteNetworkAcl'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkAcl = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkAcl',
    description:
      "Deletes the specified network ACL. You can't delete the ACL if it's associated with any subnets. You can't delete the default network ACL.",
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteNetworkAcl'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
