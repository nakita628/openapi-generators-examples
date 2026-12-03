import { os } from '@orpc/server'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

export const postMagiclink = os
  .route({
    method: 'POST',
    path: '/magiclink',
    tags: ['auth'],
    summary: 'Authenticate a user by sending them a magic link.',
    description:
      'A magic link is a special type of URL that includes a One-Time Password. When a user visits this link in a browser they are immediately authenticated.\n',
    successDescription:
      'A recovery email has been sent to the address. An empty JSON object is returned. To obfuscate whether such an email address already exists in the system this response is sent regardless whether the address exists or not.',
  })
  .input(
    type({
      email: 'string.email',
      'data?': type({}),
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
