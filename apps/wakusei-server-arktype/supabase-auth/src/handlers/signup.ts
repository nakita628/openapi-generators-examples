import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'email?': 'string.email',
      'phone?': 'string',
      'channel?': "'sms' | 'whatsapp'",
      'password?': 'string',
      'data?': type({}),
      'code_challenge?': 'string',
      'code_challenge_method?': "'plain' | 's256'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  )
  .output(type(AccessTokenResponseSchemaSchema).or(UserSchemaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
