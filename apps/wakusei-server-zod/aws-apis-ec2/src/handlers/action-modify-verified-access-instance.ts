import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyVerifiedAccessInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessInstance',
    description: 'Modifies the configuration of the specified Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessInstanceId: z.string(),
      Description: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      ClientToken: z.string().exactOptional(),
      Action: z.literal('ModifyVerifiedAccessInstance'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessInstance = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessInstance',
    description: 'Modifies the configuration of the specified Verified Access instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyVerifiedAccessInstance'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
