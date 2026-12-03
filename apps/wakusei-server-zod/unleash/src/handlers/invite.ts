import { os } from '@orpc/server'
import * as z from 'zod'
import { UserSchemaSchema } from '../components'

export const getInviteTokenValidate = os
  .route({
    method: 'GET',
    path: '/invite/{token}/validate',
    tags: ['Public signup tokens'],
    summary: 'Validate signup token',
    description:
      'Check whether the provided public sign-up token exists, has not expired and is enabled',
    successDescription: 'This response has no body.',
  })
  .input(z.object({ token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInviteTokenSignup = os
  .route({
    method: 'POST',
    path: '/invite/{token}/signup',
    tags: ['Public signup tokens'],
    summary: 'Add a user via a signup token',
    description:
      'Create a user with the viewer root role and link them to the provided signup token',
    successDescription: 'userSchema',
  })
  .input(
    z.object({
      token: z.string(),
      username: z
        .string()
        .meta({
          description: "The user's username. Must be unique if provided.",
          examples: ['Hunter'],
        })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description: "The invited user's email address",
          examples: ['hunter@example.com'],
        }),
      name: z.string().meta({ description: "The user's name", examples: ['Hunter Burgan'] }),
      password: z.string().meta({ description: "The user's password", examples: ['hunter2'] }),
    }),
  )
  .output(UserSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
