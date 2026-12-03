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
      tags: z
        .array(
          z.object({
            id: z.int().exactOptional(),
            text: z.string().exactOptional(),
            name: z.string().exactOptional(),
            count: z.int().exactOptional(),
            pm_count: z.int().exactOptional(),
            target_tag: z.string().nullable().exactOptional(),
          }),
        )
        .exactOptional(),
      extras: z.object({ categories: z.array(z.any()).exactOptional() }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
