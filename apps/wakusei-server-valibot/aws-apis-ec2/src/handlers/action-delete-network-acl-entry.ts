import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteNetworkAclEntry = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkAclEntry',
    description:
      'Deletes the specified ingress or egress entry (rule) from the specified network ACL.',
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
      Egress: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      NetworkAclId: v.string(),
      RuleNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Action: v.literal('DeleteNetworkAclEntry'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkAclEntry = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkAclEntry',
    description:
      'Deletes the specified ingress or egress entry (rule) from the specified network ACL.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteNetworkAclEntry'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
