import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      admin: z
        .boolean()
        .meta({
          description:
            'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
          examples: [true],
        })
        .exactOptional(),
      email: z
        .string()
        .meta({
          description: 'The email address of the user record you want to create',
          examples: ['user@example.com'],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'The name of the user record you want to create',
          examples: ['Jane Doe'],
        })
        .exactOptional(),
      read_only: z
        .boolean()
        .meta({
          description: 'Not used in this version of the API. For future use.',
          examples: [false],
        })
        .exactOptional(),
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
    z.object({
      userId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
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
    z.object({
      userId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
