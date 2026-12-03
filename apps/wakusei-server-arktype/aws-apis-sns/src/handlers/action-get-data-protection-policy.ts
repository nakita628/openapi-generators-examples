import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetDataProtectionPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=GetDataProtectionPolicy',
    description:
      'Retrieves the specified inline <code>DataProtectionPolicy</code> document that is stored in the specified Amazon SNS topic. ',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArn: type('string'),
      Action: type("'GetDataProtectionPolicy'"),
      Version: type("'2010-03-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetDataProtectionPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=GetDataProtectionPolicy',
    description:
      'Retrieves the specified inline <code>DataProtectionPolicy</code> document that is stored in the specified Amazon SNS topic. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetDataProtectionPolicy'"), Version: type("'2010-03-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
