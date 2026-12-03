import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUserAccounts = os
  .route({
    method: 'GET',
    path: '/userAccounts',
    tags: ['userAccounts : Find and modify user accounts '],
    summary: 'Returns a paginated list of userAccounts',
    description:
      '- Results are paginated and the default is value is 1000 if no limit is provided\n',
  })
  .input(
    type({
      'query?': type('string'),
      'sort?': type('string'),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserAccountsUserAccountId = os
  .route({
    method: 'GET',
    path: '/userAccounts/{userAccountId}',
    tags: ['userAccounts : Find and modify user accounts '],
    summary: 'Returns a single user account',
  })
  .input(type({ userAccountId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserAccountsUserAccountId = os
  .route({
    method: 'POST',
    path: '/userAccounts/{userAccountId}',
    tags: ['userAccounts : Find and modify user accounts '],
    summary: "Updates the user account or adds the user account if it doesn't exist",
    successStatus: 201,
  })
  .input(
    type({
      userAccountId: type('string'),
      userId: type('string'),
      'email?': type('string'),
      'name?': type('string'),
      'customData?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserAccountsUserAccountId = os
  .route({
    method: 'DELETE',
    path: '/userAccounts/{userAccountId}',
    tags: ['userAccounts : Find and modify user accounts '],
    summary: 'Removes the user account',
    successStatus: 204,
  })
  .input(type({ userAccountId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserAccountsUserAccountId = os
  .route({
    method: 'PATCH',
    path: '/userAccounts/{userAccountId}',
    tags: ['userAccounts : Find and modify user accounts '],
    summary: 'Updates the user account fields',
  })
  .input(
    type({
      userAccountId: type('string'),
      userId: type('string'),
      'email?': type('string'),
      'name?': type('string'),
      'customData?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
