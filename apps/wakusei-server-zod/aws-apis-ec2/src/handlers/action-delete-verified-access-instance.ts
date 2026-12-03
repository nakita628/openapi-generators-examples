import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteVerifiedAccessInstance = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedAccessInstance',
    description: 'Delete an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessInstanceId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      ClientToken: z.string().exactOptional(),
      Action: z.literal('DeleteVerifiedAccessInstance'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVerifiedAccessInstance = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVerifiedAccessInstance',
    description: 'Delete an Amazon Web Services Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteVerifiedAccessInstance'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
