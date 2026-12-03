import { os } from '@orpc/server'
import * as z from 'zod'
import { PlatformParentSingleSchema, PlatformSchema, PlatformSingleSchema } from '../components'

export const getPlatforms = os
  .route({
    method: 'GET',
    path: '/platforms',
    tags: ['platforms'],
    summary: 'Get a list of video game platforms.',
  })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(PlatformSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformsListsParents = os
  .route({
    method: 'GET',
    path: '/platforms/lists/parents',
    tags: ['platforms'],
    summary: 'Get a list of parent platforms.',
    description: 'For instance, for PS2 and PS4 the “parent platform” is PlayStation.',
  })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(PlatformParentSingleSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlatformsId = os
  .route({
    method: 'GET',
    path: '/platforms/{id}',
    tags: ['platforms'],
    summary: 'Get details of the platform.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(PlatformSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
