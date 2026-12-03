import { os } from '@orpc/server'
import * as z from 'zod'

export const getTagsJson = os
  .route({
    method: 'GET',
    path: '/tags.json',
    tags: ['Tags'],
    summary: 'Get a list of tags',
    successDescription: 'notifications',
  })
  .output(
    z.object({
      extras: z.object({ categories: z.array(z.any()).exactOptional() }).exactOptional(),
      tags: z
        .array(
          z.object({
            count: z.int().exactOptional(),
            id: z.string().exactOptional(),
            pm_count: z.int().exactOptional(),
            target_tag: z.string().nullable().exactOptional(),
            text: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
