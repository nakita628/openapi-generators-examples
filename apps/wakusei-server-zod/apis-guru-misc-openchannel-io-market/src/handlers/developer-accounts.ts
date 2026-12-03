import { os } from '@orpc/server'
import * as z from 'zod'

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

export const getDeveloperAccountsDeveloperAccountId = os
  .route({
    method: 'GET',
    path: '/developerAccounts/{developerAccountId}',
    tags: ['developerAccounts : Find and modify developer accounts'],
    summary: 'Returns a single developer account',
  })
  .input(z.object({ developerAccountId: z.string() }))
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
    z.object({
      developerAccountId: z.string(),
      developerId: z.string(),
      email: z.string().exactOptional(),
      name: z.string().exactOptional(),
      customData: z.string().exactOptional(),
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
  .input(z.object({ developerAccountId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDeveloperAccountsDeveloperAccountId = os
  .route({
    method: 'PATCH',
    path: '/developerAccounts/{developerAccountId}',
    tags: ['developerAccounts : Find and modify developer accounts'],
    summary: 'Updates the developer account fields',
  })
  .input(
    z.object({
      developerAccountId: z.string(),
      developerId: z.string(),
      email: z.string().exactOptional(),
      name: z.string().exactOptional(),
      customData: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
