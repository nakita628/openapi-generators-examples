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
    v.partial(
      v.object({
        tag_groups: v.array(
          v.partial(
            v.object({
              id: v.pipe(v.number(), v.integer()),
              name: v.string(),
              one_per_topic: v.boolean(),
              parent_tag_name: v.array(v.any()),
              permissions: v.partial(v.object({ staff: v.pipe(v.number(), v.integer()) })),
              tag_names: v.array(v.any()),
            }),
          ),
        ),
      }),
    ),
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
        one_per_topic: v.boolean(),
        parent_tag_name: v.array(v.any()),
        permissions: v.object({}),
        tag_names: v.array(v.any()),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
