import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessTokenResponseSchemaSchema } from '../components'

export const getVerify = os
  .route({
    method: 'GET',
    path: '/verify',
    tags: ['auth'],
    summary:
      'Authenticate by verifying the possession of a one-time token. Usually for use as clickable links.',
  })
  .input(
    type({
      token: type('string'),
      type: type("'signup' | 'invite' | 'recovery' | 'magiclink' | 'email_change'"),
      'redirect_to?': type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerify = os
  .route({
    method: 'POST',
    path: '/verify',
    tags: ['auth'],
    summary: 'Authenticate by verifying the possession of a one-time token.',
    successDescription: 'An access and refresh token.',
  })
  .input(
    type({
      'type?':
        "'signup' | 'recovery' | 'invite' | 'magiclink' | 'email_change' | 'sms' | 'phone_change'",
      'token?': 'string',
      'token_hash?': type('string').describe(
        'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
      ),
      'email?': type('string.email').describe(
        'Applicable only if `type` is with regards to an email address.\n',
      ),
      'phone?': type('string').describe(
        'Applicable only if `type` is with regards to an phone number.\n',
      ),
      'redirect_to?': type('string.url').describe(
        '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
      ),
    }),
  )
  .output(AccessTokenResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
