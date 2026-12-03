import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdateApplicationVersion = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateApplicationVersion',
    description:
      '<p>Updates the specified application version to have the specified properties.</p> <note> <p>If a property (for example, <code>description</code>) is not provided, the value remains unchanged. To clear properties, specify an empty string.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      VersionLabel: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      Action: v.literal('UpdateApplicationVersion'),
      Version: v.literal('2010-12-01'),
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
    v.object({ Action: v.literal('UpdateApplicationVersion'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
