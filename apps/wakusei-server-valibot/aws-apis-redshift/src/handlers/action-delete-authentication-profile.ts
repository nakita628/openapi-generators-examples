import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteAuthenticationProfile = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteAuthenticationProfile',
    description: 'Deletes an authentication profile.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AuthenticationProfileName: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9\-]+$/),
        v.maxCodePoints(63),
      ),
      Action: v.literal('DeleteAuthenticationProfile'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      Action: v.literal('DeleteAuthenticationProfile'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
