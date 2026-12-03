import { os } from '@orpc/server'
import * as z from 'zod'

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

export const getDevelopersDeveloperId = os
  .route({
    method: 'GET',
    path: '/developers/{developerId}',
    tags: ['developers : Find and modify developers'],
    summary: 'Returns a single developer',
  })
  .input(z.object({ developerId: z.string() }))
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
    z.object({
      developerId: z.string(),
      type: z.string().exactOptional(),
      email: z.string().exactOptional(),
      username: z.string().exactOptional(),
      name: z.string().exactOptional(),
      customData: z.string().exactOptional(),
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
  .input(z.object({ developerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDevelopersDeveloperId = os
  .route({
    method: 'PATCH',
    path: '/developers/{developerId}',
    tags: ['developers : Find and modify developers'],
    summary: 'Updates the developer fields',
  })
  .input(
    z.object({
      developerId: z.string(),
      type: z.string().exactOptional(),
      email: z.string().exactOptional(),
      username: z.string().exactOptional(),
      name: z.string().exactOptional(),
      customData: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
