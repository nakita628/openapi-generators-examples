import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionUpdateApplication = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateApplication',
    description:
      '<p>Updates the specified application to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear these properties, specify an empty string.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100),
      Description: z.string().max(200).exactOptional(),
      Action: z.literal('UpdateApplication'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateApplication = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateApplication',
    description:
      '<p>Updates the specified application to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear these properties, specify an empty string.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('UpdateApplication'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
