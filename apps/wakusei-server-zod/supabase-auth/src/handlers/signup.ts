import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      email: z.email().exactOptional(),
      phone: z.string().exactOptional(),
      channel: z.enum(['sms', 'whatsapp']).exactOptional(),
      password: z.string().exactOptional(),
      data: z.object({}).exactOptional(),
      code_challenge: z.string().exactOptional(),
      code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
    }),
  )
  .output(z.xor([AccessTokenResponseSchemaSchema, UserSchemaSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
