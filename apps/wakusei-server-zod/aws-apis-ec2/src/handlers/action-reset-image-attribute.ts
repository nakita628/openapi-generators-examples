import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionResetImageAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ResetImageAttribute',
    description: 'Resets an attribute of an AMI to its default value.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Attribute: z.literal('launchPermission'),
      ImageId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ResetImageAttribute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetImageAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ResetImageAttribute',
    description: 'Resets an attribute of an AMI to its default value.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ResetImageAttribute'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
