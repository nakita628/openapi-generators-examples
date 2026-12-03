import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetDataProtectionPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=GetDataProtectionPolicy',
    description:
      'Retrieves the specified inline <code>DataProtectionPolicy</code> document that is stored in the specified Amazon SNS topic. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.string(),
      Action: v.literal('GetDataProtectionPolicy'),
      Version: v.literal('2010-03-31'),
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
  .input(
    v.object({ Action: v.literal('GetDataProtectionPolicy'), Version: v.literal('2010-03-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
