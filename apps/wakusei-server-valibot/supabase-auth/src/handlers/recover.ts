import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      email: v.pipe(v.string(), v.email()),
      code_challenge: v.optional(v.string()),
      code_challenge_method: v.optional(v.picklist(['plain', 's256'])),
      gotrue_meta_security: v.optional(GoTrueSecuritySchema),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
