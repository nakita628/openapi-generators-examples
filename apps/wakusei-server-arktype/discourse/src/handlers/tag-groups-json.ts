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
      tag_groups: type(
        type({
          id: 'number.integer',
          name: 'string',
          tags: type(
            type({ id: 'number.integer', name: 'string', slug: 'string', '+': 'reject' }),
          ).array(),
          parent_tag: type(
            type({ id: 'number.integer', name: 'string', slug: 'string', '+': 'reject' }),
          ).array(),
          one_per_topic: 'boolean',
          permissions: type({ '[string]': 'number.integer' }),
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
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
        tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
        parent_tag: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
        one_per_topic: 'boolean',
        permissions: type({}),
      }),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
