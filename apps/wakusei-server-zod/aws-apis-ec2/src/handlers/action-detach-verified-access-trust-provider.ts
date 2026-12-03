import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDetachVerifiedAccessTrustProvider = os
  .route({
    method: 'GET',
    path: '/#Action=DetachVerifiedAccessTrustProvider',
    description: 'Detach a trust provider from an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessInstanceId: z.string(),
      VerifiedAccessTrustProviderId: z.string(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DetachVerifiedAccessTrustProvider'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDetachVerifiedAccessTrustProvider = os
  .route({
    method: 'POST',
    path: '/#Action=DetachVerifiedAccessTrustProvider',
    description: 'Detach a trust provider from an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DetachVerifiedAccessTrustProvider'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
