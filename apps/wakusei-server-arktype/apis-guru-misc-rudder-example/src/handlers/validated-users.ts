import { os } from '@orpc/server'
import { type } from 'arktype'
import { ValidatedUserSchema } from '../components'

export const postValidatedUsers = os
  .route({
    method: 'POST',
    path: '/validatedUsers',
    tags: ['🧩 Change requests'],
    summary: 'Update validated user list',
    description: 'Add and remove user from validated users',
    successDescription: 'Updated',
  })
  .input(
    type({ validatedUsers: type('string[]').describe('list of user to put in validated list') }),
  )
  .output(
    type({
      action: type("'addUser'").describe('The id of the action'),
      data: ValidatedUserSchema,
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteValidatedUsersUsername = os
  .route({
    method: 'DELETE',
    path: '/validatedUsers/{username}',
    tags: ['🧩 Change requests'],
    summary: 'Remove an user from validated user list',
    description: 'The user is again subject to workflow validation',
    successDescription: 'Removed user',
  })
  .input(type({ username: type('string') }))
  .output(
    type({
      action: type("'listUsers'").describe('The id of the action'),
      data: type('string').describe('the user removed from validated list'),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
