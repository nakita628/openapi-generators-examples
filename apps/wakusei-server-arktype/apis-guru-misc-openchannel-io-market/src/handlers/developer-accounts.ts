import { os } from '@orpc/server'
import { type } from 'arktype'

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

export const getDeveloperAccountsDeveloperAccountId = os
  .route({
    method: 'GET',
    path: '/developerAccounts/{developerAccountId}',
    tags: ['developerAccounts : Find and modify developer accounts'],
    summary: 'Returns a single developer account',
  })
  .input(type({ developerAccountId: type('string') }))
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
    type({
      developerAccountId: type('string'),
      developerId: type('string'),
      'email?': type('string'),
      'name?': type('string'),
      'customData?': type('string'),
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
  .input(type({ developerAccountId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeveloperAccountsDeveloperAccountId = os
  .route({
    method: 'PATCH',
    path: '/developerAccounts/{developerAccountId}',
    tags: ['developerAccounts : Find and modify developer accounts'],
    summary: 'Updates the developer account fields',
  })
  .input(
    type({
      developerAccountId: type('string'),
      developerId: type('string'),
      'email?': type('string'),
      'name?': type('string'),
      'customData?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
