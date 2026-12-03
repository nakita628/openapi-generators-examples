import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionEnableMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=EnableMFADevice',
    description:
      'Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserName: v.pipe(
        v.string(),
        v.regex(/[\w+=,.@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      SerialNumber: v.pipe(
        v.string(),
        v.regex(/[\w+=\/:,.@-]+/),
        v.minCodePoints(9),
        v.maxCodePoints(256),
      ),
      AuthenticationCode1: v.pipe(v.string(), v.regex(/[\d]+/), v.codePoints(6)),
      AuthenticationCode2: v.pipe(v.string(), v.regex(/[\d]+/), v.codePoints(6)),
      Action: v.literal('EnableMFADevice'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableMFADevice = os
  .route({
    method: 'POST',
    path: '/#Action=EnableMFADevice',
    description:
      'Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('EnableMFADevice'), Version: v.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
