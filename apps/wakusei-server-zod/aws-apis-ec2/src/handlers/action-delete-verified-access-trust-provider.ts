import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteVerifiedAccessTrustProvider = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedAccessTrustProvider',
    description: 'Delete an Amazon Web Services Verified Access trust provider.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessTrustProviderId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      ClientToken: z.string().exactOptional(),
      Action: z.literal('DeleteVerifiedAccessTrustProvider'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DeleteVerifiedAccessTrustProvider'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
