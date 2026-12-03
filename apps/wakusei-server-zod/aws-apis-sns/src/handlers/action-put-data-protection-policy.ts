import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionPutDataProtectionPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=PutDataProtectionPolicy',
    description:
      'Adds or updates an inline policy document that is stored in the specified Amazon SNS topic.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z.string(),
      DataProtectionPolicy: z.string(),
      Action: z.literal('PutDataProtectionPolicy'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPutDataProtectionPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=PutDataProtectionPolicy',
    description:
      'Adds or updates an inline policy document that is stored in the specified Amazon SNS topic.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('PutDataProtectionPolicy'), Version: z.literal('2010-03-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
