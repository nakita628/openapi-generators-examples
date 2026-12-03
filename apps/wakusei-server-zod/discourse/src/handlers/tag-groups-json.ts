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
    z.strictObject({
      tag_groups: z.array(
        z.strictObject({
          id: z.int(),
          name: z.string(),
          tags: z.array(z.strictObject({ id: z.int(), name: z.string(), slug: z.string() })),
          parent_tag: z.array(z.strictObject({ id: z.int(), name: z.string(), slug: z.string() })),
          one_per_topic: z.boolean(),
          permissions: z.record(z.string(), z.int()),
        }),
      ),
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
        tags: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
        parent_tag: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
        one_per_topic: z.boolean(),
        permissions: z.object({}),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
