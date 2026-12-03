import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionEnableMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=EnableMFADevice',
    description:
      'Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(128),
      SerialNumber: z
        .string()
        .regex(/[\w+=\/:,.@-]+/)
        .min(9)
        .max(256),
      AuthenticationCode1: z.string().regex(/[\d]+/).length(6),
      AuthenticationCode2: z.string().regex(/[\d]+/).length(6),
      Action: z.literal('EnableMFADevice'),
      Version: z.literal('2010-05-08'),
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
  .input(z.object({ Action: z.literal('EnableMFADevice'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
