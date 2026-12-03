import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDeveloperAccounts = os
  .route({
    method: 'GET',
    path: '/developerAccounts',
    tags: ['developerAccounts : Find and modify developer accounts'],
    summary: 'Returns a paginated list of developerAccounts',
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

export const getDeveloperAccountsDeveloperAccountId = os
  .route({
    method: 'GET',
    path: '/developerAccounts/{developerAccountId}',
    tags: ['developerAccounts : Find and modify developer accounts'],
    summary: 'Returns a single developer account',
  })
  .input(v.object({ developerAccountId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeveloperAccountsDeveloperAccountId = os
  .route({
    method: 'POST',
    path: '/developerAccounts/{developerAccountId}',
    tags: ['developerAccounts : Find and modify developer accounts'],
    summary: "Updates the developer account or adds the developer account if it doesn't exist",
    successStatus: 201,
  })
  .input(
    v.object({
      developerAccountId: v.string(),
      developerId: v.string(),
      email: v.optional(v.string()),
      name: v.optional(v.string()),
      customData: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDeveloperAccountsDeveloperAccountId = os
  .route({
    method: 'DELETE',
    path: '/developerAccounts/{developerAccountId}',
    tags: ['developerAccounts : Find and modify developer accounts'],
    summary: 'Removes the developer account',
    successStatus: 204,
  })
  .input(v.object({ developerAccountId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeveloperAccountsDeveloperAccountId = os
  .route({
    method: 'PATCH',
    path: '/developerAccounts/{developerAccountId}',
    tags: ['developerAccounts : Find and modify developer accounts'],
    summary: 'Updates the developer account fields',
  })
  .input(
    v.object({
      developerAccountId: v.string(),
      developerId: v.string(),
      email: v.optional(v.string()),
      name: v.optional(v.string()),
      customData: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
