import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTagGroupsIdJson = os
  .route({
    method: 'GET',
    path: '/tag_groups/{id}.json',
    tags: ['Tags'],
    summary: 'Get a single tag group',
    successDescription: 'notifications',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({
        tag_group: v.partial(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
            one_per_topic: v.boolean(),
            parent_tag_name: v.array(v.any()),
            permissions: v.partial(v.object({ everyone: v.pipe(v.number(), v.integer()) })),
            tag_names: v.array(v.any()),
          }),
        ),
      }),
    ),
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
  .input(v.object({ id: v.string(), name: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        success: v.string(),
        tag_group: v.partial(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            name: v.string(),
            one_per_topic: v.boolean(),
            parent_tag_name: v.array(v.any()),
            permissions: v.partial(v.object({ everyone: v.pipe(v.number(), v.integer()) })),
            tag_names: v.array(v.any()),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
