import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateAuthenticationProfile = os
  .route({
    method: 'GET',
    path: '/#Action=CreateAuthenticationProfile',
    description: 'Creates an authentication profile with the specified parameters.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AuthenticationProfileName: z
        .string()
        .regex(/^[a-zA-Z0-9\-]+$/)
        .max(63),
      AuthenticationProfileContent: z.string().max(2147483647),
      Action: z.literal('CreateAuthenticationProfile'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateAuthenticationProfile = os
  .route({
    method: 'POST',
    path: '/#Action=CreateAuthenticationProfile',
    description: 'Creates an authentication profile with the specified parameters.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateAuthenticationProfile'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
