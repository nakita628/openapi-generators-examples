import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUserId = os
  .route({
    method: 'GET',
    path: '/user/{id}',
    tags: ['User'],
    summary: 'User Information',
    description: 'Provides information about the user with the given ID.',
    successDescription: 'User login information.',
  })
  .input(type({ id: type('string.uuid') }))
  .output(
    type({
      avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
      id: type('string.uuid').describe('The unique ID of the user.'),
      login: type('string').describe('The login information for the user on the VCS.'),
      name: type('string').describe('The name of the user.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
