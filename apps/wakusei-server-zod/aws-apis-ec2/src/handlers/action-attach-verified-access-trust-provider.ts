import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAttachVerifiedAccessTrustProvider = os
  .route({
    method: 'GET',
    path: '/#Action=AttachVerifiedAccessTrustProvider',
    description:
      'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. One or more trust providers can be attached to an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessInstanceId: z.string(),
      VerifiedAccessTrustProviderId: z.string(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('AttachVerifiedAccessTrustProvider'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('AttachVerifiedAccessTrustProvider'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
