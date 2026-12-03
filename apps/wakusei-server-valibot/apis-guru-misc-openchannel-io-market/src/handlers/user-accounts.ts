import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.string()),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.object({ userAccountId: v.string() }))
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
    v.object({
      userAccountId: v.string(),
      userId: v.string(),
      email: v.optional(v.string()),
      name: v.optional(v.string()),
      customData: v.optional(v.string()),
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
  .input(v.object({ userAccountId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserAccountsUserAccountId = os
  .route({
    method: 'PATCH',
    path: '/userAccounts/{userAccountId}',
    tags: ['userAccounts : Find and modify user accounts '],
    summary: 'Updates the user account fields',
  })
  .input(
    v.object({
      userAccountId: v.string(),
      userId: v.string(),
      email: v.optional(v.string()),
      name: v.optional(v.string()),
      customData: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
