import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ token: v.string() }))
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
    v.object({
      token: v.string(),
      username: v.optional(
        v.pipe(
          v.string(),
          v.description("The user's username. Must be unique if provided."),
          v.metadata({ examples: ['Hunter'] }),
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description("The invited user's email address"),
        v.metadata({ examples: ['hunter@example.com'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The user's name"),
        v.metadata({ examples: ['Hunter Burgan'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description("The user's password"),
        v.metadata({ examples: ['hunter2'] }),
      ),
    }),
  )
  .output(UserSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
