import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTagGroupsJson = os
  .route({
    method: 'GET',
    path: '/tag_groups.json',
    tags: ['Tags'],
    summary: 'Get a list of tag groups',
    successDescription: 'tags',
  })
  .output(
    v.strictObject({
      tag_groups: v.array(
        v.strictObject({
          id: v.pipe(v.number(), v.integer()),
          name: v.string(),
          tags: v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              slug: v.string(),
            }),
          ),
          parent_tag: v.array(
            v.strictObject({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              slug: v.string(),
            }),
          ),
          one_per_topic: v.boolean(),
          permissions: v.record(v.string(), v.pipe(v.number(), v.integer())),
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
  .input(v.strictObject({ name: v.string() }))
  .output(
    v.strictObject({
      tag_group: v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.string(),
        tags: v.array(
          v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
        ),
        parent_tag: v.array(
          v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), slug: v.string() }),
        ),
        one_per_topic: v.boolean(),
        permissions: v.object({}),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
