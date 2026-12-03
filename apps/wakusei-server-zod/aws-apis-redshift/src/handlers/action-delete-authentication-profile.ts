import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteAuthenticationProfile = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAuthenticationProfile',
    description: 'Deletes an authentication profile.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AuthenticationProfileName: z
        .string()
        .regex(/^[a-zA-Z0-9\-]+$/)
        .max(63),
      Action: z.literal('DeleteAuthenticationProfile'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteAuthenticationProfile = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteAuthenticationProfile',
    description: 'Deletes an authentication profile.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteAuthenticationProfile'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
