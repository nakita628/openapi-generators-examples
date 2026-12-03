import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAttachVerifiedAccessTrustProvider = os
  .route({
    method: 'GET',
    path: '/#Action=AttachVerifiedAccessTrustProvider',
    description:
      'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. One or more trust providers can be attached to an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessInstanceId: v.string(),
      VerifiedAccessTrustProviderId: v.string(),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('AttachVerifiedAccessTrustProvider'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAttachVerifiedAccessTrustProvider = os
  .route({
    method: 'POST',
    path: '/#Action=AttachVerifiedAccessTrustProvider',
    description:
      'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. One or more trust providers can be attached to an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('AttachVerifiedAccessTrustProvider'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
