import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdateApplication = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateApplication',
    description:
      '<p>Updates the specified application to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear these properties, specify an empty string.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      Action: v.literal('UpdateApplication'),
      Version: v.literal('2010-12-01'),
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
  .input(v.object({ Action: v.literal('UpdateApplication'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
