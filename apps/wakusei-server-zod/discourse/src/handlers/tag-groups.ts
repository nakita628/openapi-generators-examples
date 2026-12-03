import { os } from '@orpc/server'
import * as z from 'zod'

export const getTagGroupsIdJson = os
  .route({
    method: 'GET',
    path: '/tag_groups/{id}.json',
    tags: ['Tags'],
    summary: 'Get a single tag group',
    successDescription: 'notifications',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      tag_group: z
        .object({
          id: z.int().exactOptional(),
          name: z.string().exactOptional(),
          tag_names: z.array(z.any()).exactOptional(),
          parent_tag_name: z.array(z.any()).exactOptional(),
          one_per_topic: z.boolean().exactOptional(),
          permissions: z.object({ everyone: z.int().exactOptional() }).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTagGroupsIdJson = os
  .route({
    method: 'PUT',
    path: '/tag_groups/{id}.json',
    tags: ['Tags'],
    summary: 'Update tag group',
    successDescription: 'Tag group updated',
  })
  .input(z.object({ id: z.string(), name: z.string().exactOptional() }))
  .output(
    z.object({
      success: z.string().exactOptional(),
      tag_group: z
        .object({
          id: z.int().exactOptional(),
          name: z.string().exactOptional(),
          tag_names: z.array(z.any()).exactOptional(),
          parent_tag_name: z.array(z.any()).exactOptional(),
          one_per_topic: z.boolean().exactOptional(),
          permissions: z.object({ everyone: z.int().exactOptional() }).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
