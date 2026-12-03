import { os } from '@orpc/server'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

export const postRecover = os
  .route({
    method: 'POST',
    path: '/recover',
    tags: ['auth'],
    summary: 'Request password recovery.',
    description: 'Users that have forgotten their password can have it reset with this API.\n',
    successDescription:
      'A recovery email has been sent to the address. An empty JSON object is returned. To obfuscate whether such an email address already exists in the system this response is sent regardless whether the address exists or not.',
  })
  .input(
    type({
      email: 'string.email',
      'code_challenge?': 'string',
      'code_challenge_method?': "'plain' | 's256'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
