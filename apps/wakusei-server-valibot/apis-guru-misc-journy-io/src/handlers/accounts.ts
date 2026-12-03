import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.object({
        identification: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                accountId: v.pipe(
                  v.string(),
                  v.description('Unique identifier for the account in your database'),
                ),
                domain: v.pipe(
                  v.string(),
                  v.description('The domain associated with the account (e.g. acme-inc.com)'),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
          v.description('Account identification requires an accountId, domain or both'),
        ),
      }),
      v.description('Delete an account'),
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
    v.pipe(
      v.object({
        identification: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                accountId: v.pipe(
                  v.string(),
                  v.description('Unique identifier for the account in your database'),
                ),
                domain: v.pipe(
                  v.string(),
                  v.description('The domain associated with the account (e.g. acme-inc.com)'),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
          v.description('Account identification requires an accountId, domain or both'),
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
      v.description('Update properties and/or members of an account'),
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
            v.metadata({ examples: ['Account will be created or updated'] }),
          ),
        }),
        v.description('The message specifies what is done'),
      ),
      v.pipe(
        v.partial(
          v.object({
            rejected: v.pipe(
              v.record(v.string(), v.string()),
              v.description('If validation fails, specifies the property name and error message'),
              v.metadata({ examples: [{ created_at: 'Expected a date but found a boolean.' }] }),
            ),
          }),
        ),
        v.description('Specifies if any warnings occurred when validating the properties'),
      ),
    ]),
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
    v.pipe(
      v.object({
        account: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                accountId: v.pipe(
                  v.string(),
                  v.description('Unique identifier for the account in your database'),
                ),
                domain: v.pipe(
                  v.string(),
                  v.description('The domain associated with the account (e.g. acme-inc.com)'),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
          v.description('Account identification requires an accountId, domain or both'),
        ),
        users: v.array(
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
        ),
      }),
      v.description('The identification for user and account'),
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
    v.pipe(
      v.object({
        account: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                accountId: v.pipe(
                  v.string(),
                  v.description('Unique identifier for the account in your database'),
                ),
                domain: v.pipe(
                  v.string(),
                  v.description('The domain associated with the account (e.g. acme-inc.com)'),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
          v.description('Account identification requires an accountId, domain or both'),
        ),
        users: v.array(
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
        ),
      }),
      v.description('The identification for user and account'),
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
