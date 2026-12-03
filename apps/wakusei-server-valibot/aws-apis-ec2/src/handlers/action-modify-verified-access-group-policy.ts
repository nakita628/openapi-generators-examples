import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyVerifiedAccessGroupPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessGroupPolicy',
    description: 'Modifies the specified Verified Access group policy.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessGroupId: v.string(),
      PolicyEnabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      PolicyDocument: v.optional(v.string()),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyVerifiedAccessGroupPolicy'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessGroupPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessGroupPolicy',
    description: 'Modifies the specified Verified Access group policy.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ModifyVerifiedAccessGroupPolicy'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
