import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCreateAuthenticationProfile = os
  .route({
    method: 'GET',
    path: '/#Action=CreateAuthenticationProfile',
    description: 'Creates an authentication profile with the specified parameters.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AuthenticationProfileName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9\-]+$/),
        v.maxCodePoints(63),
      ),
      AuthenticationProfileContent: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('CreateAuthenticationProfile'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      Action: v.literal('CreateAuthenticationProfile'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
