import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTagGroupsJson = os
  .route({
    method: 'GET',
    path: '/tag_groups.json',
    tags: ['Tags'],
    summary: 'Get a list of tag groups',
    successDescription: 'tags',
  })
  .output(
    type({
      'tag_groups?': type(
        type({
          'id?': 'number.integer',
          'name?': 'string',
          'one_per_topic?': 'boolean',
          'parent_tag_name?': 'unknown[]',
          'permissions?': type({ 'staff?': 'number.integer' }),
          'tag_names?': 'unknown[]',
        }),
      ).array(),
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
  .input(type({ name: 'string', '+': 'reject' }))
  .output(
    type({
      tag_group: type({
        id: 'number.integer',
        name: 'string',
        one_per_topic: 'boolean',
        parent_tag_name: 'unknown[]',
        permissions: type({}),
        tag_names: 'unknown[]',
      }),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
