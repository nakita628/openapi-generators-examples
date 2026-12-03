import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyVerifiedAccessGroupPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessGroupPolicy',
    description: 'Modifies the specified Verified Access group policy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessGroupId: z.string(),
      PolicyEnabled: z.stringbool(),
      PolicyDocument: z.string().exactOptional(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyVerifiedAccessGroupPolicy'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessGroupPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessGroupPolicy',
    description: 'Modifies the specified Verified Access group policy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyVerifiedAccessGroupPolicy'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
