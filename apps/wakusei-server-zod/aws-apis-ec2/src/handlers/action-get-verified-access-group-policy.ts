import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetVerifiedAccessGroupPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=GetVerifiedAccessGroupPolicy',
    description: 'Shows the contents of the Verified Access policy associated with the group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessGroupId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('GetVerifiedAccessGroupPolicy'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetVerifiedAccessGroupPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=GetVerifiedAccessGroupPolicy',
    description: 'Shows the contents of the Verified Access policy associated with the group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetVerifiedAccessGroupPolicy'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
