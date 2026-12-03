import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      identification: type({
        'accountId?': type('string').describe('Unique identifier for the account in your database'),
        'domain?': type('string').describe(
          'The domain associated with the account (e.g. acme-inc.com)',
        ),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('Account identification requires an accountId, domain or both'),
    }).describe('Delete an account'),
  )
  .output(
    type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
    type({
      identification: type({
        'accountId?': type('string').describe('Unique identifier for the account in your database'),
        'domain?': type('string').describe(
          'The domain associated with the account (e.g. acme-inc.com)',
        ),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('Account identification requires an accountId, domain or both'),
      'properties?': type({ '[string]': 'string | null | boolean | number | string[]' }).describe(
        'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
      ),
    }).describe('Update properties and/or members of an account'),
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
          'If validation fails, specifies the property name and error message',
        ),
      }).describe('Specifies if any warnings occurred when validating the properties'),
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
    type({
      account: type({
        'accountId?': type('string').describe('Unique identifier for the account in your database'),
        'domain?': type('string').describe(
          'The domain associated with the account (e.g. acme-inc.com)',
        ),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('Account identification requires an accountId, domain or both'),
      users: type(
        type({
          identification: type({
            'email?': type('string.email').describe('Email address of the user'),
            'userId?': type('string').describe('Unique identifier for the user in your database'),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('User identification requires a userId, email or both'),
        }),
      ).array(),
    }).describe('The identification for user and account'),
  )
  .output(
    type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done')),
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
    type({
      account: type({
        'accountId?': type('string').describe('Unique identifier for the account in your database'),
        'domain?': type('string').describe(
          'The domain associated with the account (e.g. acme-inc.com)',
        ),
      })
        .narrow((data) => Object.keys(data).length >= 1)
        .describe('Account identification requires an accountId, domain or both'),
      users: type(
        type({
          identification: type({
            'email?': type('string.email').describe('Email address of the user'),
            'userId?': type('string').describe('Unique identifier for the user in your database'),
          })
            .narrow((data) => Object.keys(data).length >= 1)
            .describe('User identification requires a userId, email or both'),
        }),
      ).array(),
    }).describe('The identification for user and account'),
  )
  .output(
    type(
      type({ meta: type({ requestId: 'string', status: 'number' }) }).describe(
        'The basic response containing the unique ID of the request and the response status',
      ),
    ).and(type({ message: 'string' }).describe('The message specifies what is done')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
