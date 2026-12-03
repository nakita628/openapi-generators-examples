import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  InlineResponse2011Schema,
  InlineResponse201Schema,
  InlineResponse202Schema,
} from '../components'

export const postAuthenticationAppkey = os
  .route({
    method: 'POST',
    path: '/authentication/appkey',
    tags: ['authentication'],
    summary: 'Request app key',
    description: 'Request a new app key by passing username and password for app account',
    successStatus: 201,
    successDescription: 'app key created',
  })
  .input(
    type({
      username: type('string'),
      password: type('string'),
      supportsYubikey: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(InlineResponse201Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticationAppkey = os
  .route({
    method: 'PUT',
    path: '/authentication/appkey',
    tags: ['authentication'],
    summary: 'Deactivate app key',
    description: 'Pass your app key to deactivate the key',
    successStatus: 202,
    successDescription: 'App key deactivated',
  })
  .input(type({ app_key: type('string') }))
  .output(InlineResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthenticationAppkey = os
  .route({
    method: 'PATCH',
    path: '/authentication/appkey',
    tags: ['authentication'],
    summary: 'Compromise app key',
    description:
      'Pass an app key to mark it as compromised. This may be submitted by the app owner or a concerned party that has optained the compromised app key.',
    successStatus: 202,
    successDescription: 'App key deactivated',
  })
  .input(type({ app_key: type('string'), 'comments?': type('string') }))
  .output(InlineResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticationAuthkey = os
  .route({
    method: 'GET',
    path: '/authentication/authkey',
    tags: ['authentication'],
    summary: 'Request auth key for user (login user)',
    description:
      'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
    successDescription: 'User Authenticated Sucessfully',
  })
  .input(
    type({
      username: type('string'),
      password: type('string'),
      'otp?': type('string'),
      'deviceName?': type('string'),
      'identifierForVendor?': type('string'),
    }),
  )
  .output(InlineResponse2011Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticationAuthkey = os
  .route({
    method: 'POST',
    path: '/authentication/authkey',
    tags: ['authentication'],
    summary: 'Request auth key for user (login user)',
    description:
      'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
    successDescription: 'User Authenticated Sucessfully',
  })
  .input(type({ username: type('string'), password: type('string'), 'otp?': type('string') }))
  .output(InlineResponse2011Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthenticationAuthkey = os
  .route({
    method: 'PUT',
    path: '/authentication/authkey',
    tags: ['authentication'],
    summary: 'Deactivate auth key (logout)',
    description: 'Deactivate auth key for user logging them out of your application',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(type({ auth_key: type('string') }))
  .output(InlineResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthenticationAuthkey = os
  .route({
    method: 'PATCH',
    path: '/authentication/authkey',
    tags: ['authentication'],
    summary: 'Compromise auth key',
    description: 'Mark user auth key as compromised',
    successStatus: 202,
    successDescription: 'Auth key marked as compromised and locked',
  })
  .input(type({ auth_key: type('string'), 'comments?': type('string') }))
  .output(InlineResponse202Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticationVerifyotp = os
  .route({
    method: 'GET',
    path: '/authentication/verifyotp',
    tags: ['authentication'],
    summary: 'Verifies YubiKey OTP for authenticated user',
    description: 'Verifies YubiKey OTP for authenticated user',
    successDescription: 'User Authenticated Sucessfully',
  })
  .input(type({ otp: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
