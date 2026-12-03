import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyVerifiedAccessGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessGroup',
    description: 'Modifies the specified Verified Access group configuration.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessGroupId: z.string(),
      VerifiedAccessInstanceId: z.string().exactOptional(),
      Description: z.string().exactOptional(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyVerifiedAccessGroup'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessGroup',
    description: 'Modifies the specified Verified Access group configuration.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyVerifiedAccessGroup'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
