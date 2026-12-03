import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ token: type('string') }))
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
    type({
      token: type('string'),
      'username?': type('string').describe("The user's username. Must be unique if provided."),
      email: type('string').describe("The invited user's email address"),
      name: type('string').describe("The user's name"),
      password: type('string').describe("The user's password"),
    }),
  )
  .output(UserSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
