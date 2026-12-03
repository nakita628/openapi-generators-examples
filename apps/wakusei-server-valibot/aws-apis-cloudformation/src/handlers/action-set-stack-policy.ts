import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionSetStackPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=SetStackPolicy',
    description: 'Sets a stack policy for a specified stack.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      StackName: v.string(),
      StackPolicyBody: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
      StackPolicyURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350))),
      Action: v.literal('SetStackPolicy'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetStackPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=SetStackPolicy',
    description: 'Sets a stack policy for a specified stack.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('SetStackPolicy'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
