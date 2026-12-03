import { os } from '@orpc/server'
import * as z from 'zod'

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
    z
      .object({
        identification: z
          .looseObject({
            email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
            userId: z
              .string()
              .meta({ description: 'Unique identifier for the user in your database' })
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .meta({ description: 'User identification requires a userId, email or both' }),
      })
      .meta({ description: 'Delete a user' }),
  )
  .output(
    z.intersection(
      z
        .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
        .meta({
          description:
            'The basic response containing the unique ID of the request and the response status',
        }),
      z.object({ message: z.string() }).meta({ description: 'The message specifies what is done' }),
    ),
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
    z
      .object({
        identification: z
          .looseObject({
            email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
            userId: z
              .string()
              .meta({ description: 'Unique identifier for the user in your database' })
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .meta({ description: 'User identification requires a userId, email or both' }),
        properties: z
          .record(
            z.string(),
            z.xor([z.string().nullable(), z.boolean(), z.number(), z.array(z.string())]),
          )
          .meta({
            description:
              'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
          })
          .exactOptional(),
      })
      .meta({ description: 'Update properties of a user' }),
  )
  .output(
    z.intersection(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z
          .object({ message: z.string().meta({ examples: ['User will be created or updated'] }) })
          .meta({ description: 'The message specifies what is done' }),
      ),
      z
        .object({
          rejected: z
            .record(z.string(), z.string())
            .meta({
              description: 'If validation fails, specifies property name and error description',
              examples: [{ created_at: 'Expected a date but found a boolean.' }],
            })
            .exactOptional(),
        })
        .meta({ description: 'Specifies if any warnings occurred when validating the properties' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
