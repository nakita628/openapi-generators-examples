import { os } from '@orpc/server'
import * as z from 'zod'
import { LoginResponseSchema } from '../components'

export const postLogin = os
  .route({
    method: 'POST',
    path: '/login',
    tags: ['Authentication'],
    summary: 'Log in to get an API token',
    description: 'Submit your email and password to get an API token',
    successDescription: 'Success',
  })
  .input(
    z.object({
      email: z
        .string()
        .meta({ examples: ['aijaz@example.org'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ examples: ['hunter2'] })
        .exactOptional(),
      source: z.enum(['iOS', 'android', 'web']).exactOptional(),
    }),
  )
  .output(LoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
