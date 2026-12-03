import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetStackPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=GetStackPolicy',
    description:
      "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackName: z.string(),
      Action: z.literal('GetStackPolicy'),
      Version: z.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetStackPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=GetStackPolicy',
    description:
      "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('GetStackPolicy'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
