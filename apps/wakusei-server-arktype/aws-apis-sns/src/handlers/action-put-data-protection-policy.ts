import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionPutDataProtectionPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=PutDataProtectionPolicy',
    description:
      'Adds or updates an inline policy document that is stored in the specified Amazon SNS topic.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArn: type('string'),
      DataProtectionPolicy: type('string'),
      Action: type("'PutDataProtectionPolicy'"),
      Version: type("'2010-03-31'"),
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
  .input(type({ Action: type("'PutDataProtectionPolicy'"), Version: type("'2010-03-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
