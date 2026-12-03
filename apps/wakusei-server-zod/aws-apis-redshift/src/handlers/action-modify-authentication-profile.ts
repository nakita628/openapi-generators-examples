import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyAuthenticationProfile = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyAuthenticationProfile',
    description: 'Modifies an authentication profile.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AuthenticationProfileName: z
        .string()
        .regex(/^[a-zA-Z0-9\-]+$/)
        .max(63),
      AuthenticationProfileContent: z.string().max(2147483647),
      Action: z.literal('ModifyAuthenticationProfile'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyAuthenticationProfile = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyAuthenticationProfile',
    description: 'Modifies an authentication profile.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyAuthenticationProfile'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
