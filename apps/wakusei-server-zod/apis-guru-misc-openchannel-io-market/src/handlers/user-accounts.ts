import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      query: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ userAccountId: z.string() }))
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
    z.object({
      userAccountId: z.string(),
      userId: z.string(),
      email: z.string().exactOptional(),
      name: z.string().exactOptional(),
      customData: z.string().exactOptional(),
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
  .input(z.object({ userAccountId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserAccountsUserAccountId = os
  .route({
    method: 'PATCH',
    path: '/userAccounts/{userAccountId}',
    tags: ['userAccounts : Find and modify user accounts '],
    summary: 'Updates the user account fields',
  })
  .input(
    z.object({
      userAccountId: z.string(),
      userId: z.string(),
      email: z.string().exactOptional(),
      name: z.string().exactOptional(),
      customData: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
