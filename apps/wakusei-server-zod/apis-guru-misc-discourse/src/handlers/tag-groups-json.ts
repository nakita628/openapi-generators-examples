import { os } from '@orpc/server'
import * as z from 'zod'

export const getTagGroupsJson = os
  .route({
    method: 'GET',
    path: '/tag_groups.json',
    tags: ['Tags'],
    summary: 'Get a list of tag groups',
    successDescription: 'tags',
  })
  .output(
    z.object({
      tag_groups: z
        .array(
          z.object({
            id: z.int().exactOptional(),
            name: z.string().exactOptional(),
            one_per_topic: z.boolean().exactOptional(),
            parent_tag_name: z.array(z.any()).exactOptional(),
            permissions: z.object({ staff: z.int().exactOptional() }).exactOptional(),
            tag_names: z.array(z.any()).exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagGroupsJson = os
  .route({
    method: 'POST',
    path: '/tag_groups.json',
    tags: ['Tags'],
    summary: 'Creates a tag group',
    successDescription: 'tag group created',
  })
  .input(z.strictObject({ name: z.string() }))
  .output(
    z.strictObject({
      tag_group: z.object({
        id: z.int(),
        name: z.string(),
        one_per_topic: z.boolean(),
        parent_tag_name: z.array(z.any()),
        permissions: z.object({}),
        tag_names: z.array(z.any()),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
