import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=GetMFADevice',
    description: 'Retrieves information about an MFA device for a specified user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SerialNumber: v.pipe(
        v.string(),
        v.regex(/[\w+=\/:,.@-]+/),
        v.minCodePoints(9),
        v.maxCodePoints(256),
      ),
      UserName: v.optional(
        v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      ),
      Action: v.literal('GetMFADevice'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetMFADevice = os
  .route({
    method: 'POST',
    path: '/#Action=GetMFADevice',
    description: 'Retrieves information about an MFA device for a specified user.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetMFADevice'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
