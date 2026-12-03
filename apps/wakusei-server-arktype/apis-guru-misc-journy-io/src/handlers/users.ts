import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteUsers = os
  .route({
    method: 'DELETE',
    path: '/users',
    tags: ['Users'],
    summary: 'Delete user',
    description: 'Endpoint to delete a user.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    type({
      identification: type({
        'email?': type('string.email').describe('Email address of the user'),
        'userId?': type('string').describe('Unique identifier for the user in your database'),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('User identification requires a userId, email or both'),
    }).describe('Delete a user'),
  )
  .output(
    type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUpsert = os
  .route({
    method: 'POST',
    path: '/users/upsert',
    tags: ['Users'],
    summary: 'Create or update user',
    description: 'Endpoint to create or update a user.',
    successStatus: 201,
    successDescription: 'User will be created',
  })
  .input(
    type({
      identification: type({
        'email?': type('string.email').describe('Email address of the user'),
        'userId?': type('string').describe('Unique identifier for the user in your database'),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('User identification requires a userId, email or both'),
      'properties?': type({ '[string]': 'string | null | boolean | number | string[]' }).describe(
        'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
      ),
    }).describe('Update properties of a user'),
  )
  .output(
    type(
      type(
        type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ).and(type({ message: 'string' }).describe('The message specifies what is done')),
    ).and(
      type({
        'rejected?': type({ '[string]': 'string' }).describe(
          'If validation fails, specifies property name and error description',
        ),
      }).describe('Specifies if any warnings occurred when validating the properties'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
