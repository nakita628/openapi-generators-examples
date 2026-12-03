import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteVerifiedAccessTrustProvider = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedAccessTrustProvider',
    description: 'Delete an Amazon Web Services Verified Access trust provider.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessTrustProviderId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ClientToken: v.optional(v.string()),
      Action: v.literal('DeleteVerifiedAccessTrustProvider'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVerifiedAccessTrustProvider = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVerifiedAccessTrustProvider',
    description: 'Delete an Amazon Web Services Verified Access trust provider.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteVerifiedAccessTrustProvider'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
