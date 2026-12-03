import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDevelopers = os
  .route({
    method: 'GET',
    path: '/developers',
    tags: ['developers : Find and modify developers'],
    summary: 'Returns a paginated list of developers',
    description:
      '- Results are paginated and the default is value is 100 if no limit is provided\n',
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

export const getDevelopersDeveloperId = os
  .route({
    method: 'GET',
    path: '/developers/{developerId}',
    tags: ['developers : Find and modify developers'],
    summary: 'Returns a single developer',
  })
  .input(v.object({ developerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevelopersDeveloperId = os
  .route({
    method: 'POST',
    path: '/developers/{developerId}',
    tags: ['developers : Find and modify developers'],
    summary: "Updates the developer record or adds the developer if it doesn't exist",
    successStatus: 201,
  })
  .input(
    v.object({
      developerId: v.string(),
      type: v.optional(v.string()),
      email: v.optional(v.string()),
      username: v.optional(v.string()),
      name: v.optional(v.string()),
      customData: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevelopersDeveloperId = os
  .route({
    method: 'DELETE',
    path: '/developers/{developerId}',
    tags: ['developers : Find and modify developers'],
    summary: 'Removes a single developer',
    successStatus: 204,
  })
  .input(v.object({ developerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDevelopersDeveloperId = os
  .route({
    method: 'PATCH',
    path: '/developers/{developerId}',
    tags: ['developers : Find and modify developers'],
    summary: 'Updates the developer fields',
  })
  .input(
    v.object({
      developerId: v.string(),
      type: v.optional(v.string()),
      email: v.optional(v.string()),
      username: v.optional(v.string()),
      name: v.optional(v.string()),
      customData: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
