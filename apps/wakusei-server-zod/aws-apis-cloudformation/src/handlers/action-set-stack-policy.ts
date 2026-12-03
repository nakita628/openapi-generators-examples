import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSetStackPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=SetStackPolicy',
    description: 'Sets a stack policy for a specified stack.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      StackName: z.string(),
      StackPolicyBody: z.string().min(1).max(16384).exactOptional(),
      StackPolicyURL: z.string().min(1).max(1350).exactOptional(),
      Action: z.literal('SetStackPolicy'),
      Version: z.literal('2010-05-15'),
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
  .input(z.object({ Action: z.literal('SetStackPolicy'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
