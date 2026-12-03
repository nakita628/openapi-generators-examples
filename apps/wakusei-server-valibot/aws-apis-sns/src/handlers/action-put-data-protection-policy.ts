import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionPutDataProtectionPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=PutDataProtectionPolicy',
    description:
      'Adds or updates an inline policy document that is stored in the specified Amazon SNS topic.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.string(),
      DataProtectionPolicy: v.string(),
      Action: v.literal('PutDataProtectionPolicy'),
      Version: v.literal('2010-03-31'),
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
    v.object({ Action: v.literal('PutDataProtectionPolicy'), Version: v.literal('2010-03-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
