import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        admin: v.pipe(
          v.boolean(),
          v.description(
            'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
          ),
          v.metadata({ examples: [true] }),
        ),
        email: v.pipe(
          v.string(),
          v.description('The email address of the user record you want to create'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the user record you want to create'),
          v.metadata({ examples: ['Jane Doe'] }),
        ),
        read_only: v.pipe(
          v.boolean(),
          v.description('Not used in this version of the API. For future use.'),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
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
    v.object({
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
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
    v.object({
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
