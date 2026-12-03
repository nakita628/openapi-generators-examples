import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyAuthenticationProfile = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyAuthenticationProfile',
    description: 'Modifies an authentication profile.',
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
      Action: v.literal('ModifyAuthenticationProfile'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      Action: v.literal('ModifyAuthenticationProfile'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
