import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      token: v.string(),
      type: v.picklist(['signup', 'invite', 'recovery', 'magiclink', 'email_change']),
      redirect_to: v.optional(v.pipe(v.string(), v.url())),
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
    v.partial(
      v.object({
        type: v.picklist([
          'signup',
          'recovery',
          'invite',
          'magiclink',
          'email_change',
          'sms',
          'phone_change',
        ]),
        token: v.string(),
        token_hash: v.pipe(
          v.string(),
          v.description(
            'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
          ),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Applicable only if `type` is with regards to an email address.\n'),
        ),
        phone: v.pipe(
          v.string(),
          v.description('Applicable only if `type` is with regards to an phone number.\n'),
        ),
        redirect_to: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
          ),
        ),
      }),
    ),
  )
  .output(AccessTokenResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
