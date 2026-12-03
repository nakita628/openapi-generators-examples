import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteVerifiedAccessGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedAccessGroup',
    description: 'Delete an Amazon Web Services Verified Access group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessGroupId: v.string(),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteVerifiedAccessGroup'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVerifiedAccessGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVerifiedAccessGroup',
    description: 'Delete an Amazon Web Services Verified Access group.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteVerifiedAccessGroup'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
