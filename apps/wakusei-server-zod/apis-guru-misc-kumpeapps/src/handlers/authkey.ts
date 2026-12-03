import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ username: z.string(), password: z.string(), otp: z.string().exactOptional() }))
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
  .input(z.object({ username: z.string(), password: z.string(), otp: z.string().exactOptional() }))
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
  .input(z.object({ auth_key: z.string() }))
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
  .input(z.object({ auth_key: z.string(), comments: z.string().exactOptional() }))
  .output(InlineResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
