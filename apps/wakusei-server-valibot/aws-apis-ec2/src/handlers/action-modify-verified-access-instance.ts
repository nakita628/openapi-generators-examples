import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyVerifiedAccessInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessInstance',
    description: 'Modifies the configuration of the specified Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessInstanceId: v.string(),
      Description: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ClientToken: v.optional(v.string()),
      Action: v.literal('ModifyVerifiedAccessInstance'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessInstance = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessInstance',
    description: 'Modifies the configuration of the specified Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ModifyVerifiedAccessInstance'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
