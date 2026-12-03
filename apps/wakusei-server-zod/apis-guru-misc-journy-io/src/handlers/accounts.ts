import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteAccounts = os
  .route({
    method: 'DELETE',
    path: '/accounts',
    tags: ['Accounts'],
    summary: 'Delete account',
    description: 'Endpoint used to delete an account.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    z
      .object({
        identification: z
          .looseObject({
            accountId: z
              .string()
              .meta({ description: 'Unique identifier for the account in your database' })
              .exactOptional(),
            domain: z
              .string()
              .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .meta({ description: 'Account identification requires an accountId, domain or both' }),
      })
      .meta({ description: 'Delete an account' }),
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

export const postAccountsUpsert = os
  .route({
    method: 'POST',
    path: '/accounts/upsert',
    tags: ['Accounts'],
    summary: 'Create or update account',
    description: 'Endpoint used to create or update an account.',
    successStatus: 201,
    successDescription: 'Account will be created',
  })
  .input(
    z
      .object({
        identification: z
          .looseObject({
            accountId: z
              .string()
              .meta({ description: 'Unique identifier for the account in your database' })
              .exactOptional(),
            domain: z
              .string()
              .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .meta({ description: 'Account identification requires an accountId, domain or both' }),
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
      .meta({ description: 'Update properties and/or members of an account' }),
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
          .object({
            message: z.string().meta({ examples: ['Account will be created or updated'] }),
          })
          .meta({ description: 'The message specifies what is done' }),
      ),
      z
        .object({
          rejected: z
            .record(z.string(), z.string())
            .meta({
              description: 'If validation fails, specifies the property name and error message',
              examples: [{ created_at: 'Expected a date but found a boolean.' }],
            })
            .exactOptional(),
        })
        .meta({ description: 'Specifies if any warnings occurred when validating the properties' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsUsersAdd = os
  .route({
    method: 'POST',
    path: '/accounts/users/add',
    tags: ['Accounts'],
    summary: 'Add users to an account',
    description: 'You can add up to 100 users to an account.',
    successStatus: 201,
    successDescription: 'Object was created',
  })
  .input(
    z
      .object({
        account: z
          .looseObject({
            accountId: z
              .string()
              .meta({ description: 'Unique identifier for the account in your database' })
              .exactOptional(),
            domain: z
              .string()
              .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .meta({ description: 'Account identification requires an accountId, domain or both' }),
        users: z.array(
          z.object({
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
          }),
        ),
      })
      .meta({ description: 'The identification for user and account' }),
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

export const postAccountsUsersRemove = os
  .route({
    method: 'POST',
    path: '/accounts/users/remove',
    tags: ['Accounts'],
    summary: 'Remove user from account',
    description:
      'You can remove up to 100 users from an account.\n\nWhen removing a user, the user will still be stored in journy.io, but marked as "removed".\n',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z
      .object({
        account: z
          .looseObject({
            accountId: z
              .string()
              .meta({ description: 'Unique identifier for the account in your database' })
              .exactOptional(),
            domain: z
              .string()
              .meta({ description: 'The domain associated with the account (e.g. acme-inc.com)' })
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .meta({ description: 'Account identification requires an accountId, domain or both' }),
        users: z.array(
          z.object({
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
          }),
        ),
      })
      .meta({ description: 'The identification for user and account' }),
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
