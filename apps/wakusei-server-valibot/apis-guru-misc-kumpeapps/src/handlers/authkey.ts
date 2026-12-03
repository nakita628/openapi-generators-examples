import { os } from '@orpc/server'
import * as v from 'valibot'
import { InlineResponse2011Schema, InlineResponse202Schema } from '../components'

export const getAuthkey = os
  .route({
    method: 'GET',
    path: '/authkey',
    tags: ['authentication'],
    summary: 'Request auth key for user (login user)',
    description:
      'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
    deprecated: true,
    successDescription: 'User Authenticated Sucessfully',
  })
  .input(v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }))
  .output(InlineResponse2011Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthkey = os
  .route({
    method: 'POST',
    path: '/authkey',
    tags: ['authentication'],
    summary: 'Request auth key for user (login user)',
    description:
      'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
    deprecated: true,
    successDescription: 'User Authenticated Sucessfully',
  })
  .input(v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }))
  .output(InlineResponse2011Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthkey = os
  .route({
    method: 'PUT',
    path: '/authkey',
    tags: ['authentication'],
    summary: 'Deactivate auth key (logout)',
    description: 'Deactivate auth key for user logging them out of your application',
    deprecated: true,
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ auth_key: v.string() }))
  .output(InlineResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthkey = os
  .route({
    method: 'PATCH',
    path: '/authkey',
    tags: ['authentication'],
    summary: 'Compromise auth key',
    description: 'Mark user auth key as compromised',
    deprecated: true,
    successStatus: 202,
    successDescription: 'Auth key marked as compromised and locked',
  })
  .input(v.object({ auth_key: v.string(), comments: v.optional(v.string()) }))
  .output(InlineResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
