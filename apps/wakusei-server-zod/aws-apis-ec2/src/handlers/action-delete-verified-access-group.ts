import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteVerifiedAccessGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedAccessGroup',
    description: 'Delete an Amazon Web Services Verified Access group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessGroupId: z.string(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteVerifiedAccessGroup'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('DeleteVerifiedAccessGroup'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
