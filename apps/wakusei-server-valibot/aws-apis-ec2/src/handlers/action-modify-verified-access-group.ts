import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyVerifiedAccessGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessGroup',
    description: 'Modifies the specified Verified Access group configuration.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessGroupId: v.string(),
      VerifiedAccessInstanceId: v.optional(v.string()),
      Description: v.optional(v.string()),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyVerifiedAccessGroup'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessGroup',
    description: 'Modifies the specified Verified Access group configuration.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('ModifyVerifiedAccessGroup'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
