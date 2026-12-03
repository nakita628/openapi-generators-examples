import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=GetMFADevice',
    description: 'Retrieves information about an MFA device for a specified user.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SerialNumber: z
        .string()
        .regex(/[\w+=\/:,.@-]+/)
        .min(9)
        .max(256),
      UserName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(64)
        .exactOptional(),
      Action: z.literal('GetMFADevice'),
      Version: z.literal('2010-05-08'),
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
  .input(z.object({ Action: z.literal('GetMFADevice'), Version: z.literal('2010-05-08') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
