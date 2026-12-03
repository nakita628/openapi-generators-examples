import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetStackPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=GetStackPolicy',
    description:
      "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackName: v.string(),
      Action: v.literal('GetStackPolicy'),
      Version: v.literal('2010-05-15'),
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
  .input(v.object({ Action: v.literal('GetStackPolicy'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
