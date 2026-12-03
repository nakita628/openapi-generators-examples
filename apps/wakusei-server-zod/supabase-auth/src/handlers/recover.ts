import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      email: z.email(),
      code_challenge: z.string().exactOptional(),
      code_challenge_method: z.enum(['plain', 's256']).exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
