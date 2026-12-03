import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      email: v.pipe(v.string(), v.email()),
      data: v.optional(v.object({})),
      gotrue_meta_security: v.optional(GoTrueSecuritySchema),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
