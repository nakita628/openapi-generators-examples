import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionUpdateApplicationVersion = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateApplicationVersion',
    description:
      '<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100),
      VersionLabel: z.string().min(1).max(100),
      Description: z.string().max(200).exactOptional(),
      Action: z.literal('UpdateApplicationVersion'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateApplicationVersion = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateApplicationVersion',
    description:
      '<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('UpdateApplicationVersion'), Version: z.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
