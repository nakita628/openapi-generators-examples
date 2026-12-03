import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateUserResponseSchema, UserRecordSchema } from '../components'

export const postUser = os
  .route({
    method: 'POST',
    path: '/user',
    tags: ['Team Members'],
    summary: 'Create a user',
    description: 'Use this endpoint to create a team member (user) record',
    successDescription: 'Success',
  })
  .input(
    type({
      'admin?': type('boolean').describe(
        'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
      ),
      'email?': type('string').describe('The email address of the user record you want to create'),
      'name?': type('string').describe('The name of the user record you want to create'),
      'read_only?': type('boolean').describe(
        'Not used in this version of the API. For future use.',
      ),
    }),
  )
  .output(CreateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserUserId = os
  .route({
    method: 'GET',
    path: '/user/{userId}',
    tags: ['Team Members'],
    summary: "Retrieve the information associated with a team member's user record",
    description: "Retrieve the information associated with a user's account\n",
    successDescription: 'Success',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(UserRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUserId = os
  .route({
    method: 'DELETE',
    path: '/user/{userId}',
    tags: ['Team Members'],
    summary: "Delete a team member's user record",
    description:
      'To preserve referential integrity in the database, the user account  will not be deleted from the database. Rather, the password will be set to the empty string, effectively preventing that user from logging in. Furthermore, all active sessions for that user will be deleted, as will any password reset tokens. \n',
    successDescription: 'Success',
  })
  .input(
    type({
      userId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
