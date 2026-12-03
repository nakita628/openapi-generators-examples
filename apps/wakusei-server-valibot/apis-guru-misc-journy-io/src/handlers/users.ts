import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.object({
        identification: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address of the user'),
                ),
                userId: v.pipe(
                  v.string(),
                  v.description('Unique identifier for the user in your database'),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
          v.description('User identification requires a userId, email or both'),
        ),
      }),
      v.description('Delete a user'),
    ),
  )
  .output(
    v.intersect([
      v.pipe(
        v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
        v.description(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ),
      v.pipe(
        v.object({ message: v.string() }),
        v.description('The message specifies what is done'),
      ),
    ]),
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
    v.pipe(
      v.object({
        identification: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address of the user'),
                ),
                userId: v.pipe(
                  v.string(),
                  v.description('Unique identifier for the user in your database'),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
          v.description('User identification requires a userId, email or both'),
        ),
        properties: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([v.nullable(v.string()), v.boolean(), v.number(), v.array(v.string())]),
            ),
            v.description(
              'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            ),
          ),
        ),
      }),
      v.description('Update properties of a user'),
    ),
  )
  .output(
    v.intersect([
      v.pipe(
        v.object({ meta: v.object({ requestId: v.string(), status: v.number() }) }),
        v.description(
          'The basic response containing the unique ID of the request and the response status',
        ),
      ),
      v.pipe(
        v.object({
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['User will be created or updated'] }),
          ),
        }),
        v.description('The message specifies what is done'),
      ),
      v.pipe(
        v.partial(
          v.object({
            rejected: v.pipe(
              v.record(v.string(), v.string()),
              v.description('If validation fails, specifies property name and error description'),
              v.metadata({ examples: [{ created_at: 'Expected a date but found a boolean.' }] }),
            ),
          }),
        ),
        v.description('Specifies if any warnings occurred when validating the properties'),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
