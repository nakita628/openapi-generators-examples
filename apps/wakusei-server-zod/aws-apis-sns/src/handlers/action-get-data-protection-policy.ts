import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetDataProtectionPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=GetDataProtectionPolicy',
    description:
      'Retrieves the specified inline <code>DataProtectionPolicy</code> document that is stored in the specified Amazon SNS topic. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z.string(),
      Action: z.literal('GetDataProtectionPolicy'),
      Version: z.literal('2010-03-31'),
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
    z.object({ Action: z.literal('GetDataProtectionPolicy'), Version: z.literal('2010-03-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
