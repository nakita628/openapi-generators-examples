import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccessTokenResponseSchemaSchema,
  GoTrueSecuritySchema,
  UserSchemaSchema,
} from '../components'

export const postSignup = os
  .route({
    method: 'POST',
    path: '/signup',
    tags: ['auth'],
    summary: 'Signs a user up.',
    description: 'Creates a new user.\n',
    successDescription:
      'A user already exists and is not confirmed (in which case a user object is returned). A user did not exist and is signed up. If email or phone confirmation is enabled, returns a user object. If confirmation is disabled, returns an access token and refresh token response.\n',
  })
  .input(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.email()),
        phone: v.string(),
        channel: v.picklist(['sms', 'whatsapp']),
        password: v.string(),
        data: v.object({}),
        code_challenge: v.string(),
        code_challenge_method: v.picklist(['plain', 's256']),
        gotrue_meta_security: GoTrueSecuritySchema,
      }),
    ),
  )
  .output(v.union([AccessTokenResponseSchemaSchema, UserSchemaSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
