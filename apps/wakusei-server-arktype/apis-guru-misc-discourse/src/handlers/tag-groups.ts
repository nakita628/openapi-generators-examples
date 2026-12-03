import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTagGroupsIdJson = os
  .route({
    method: 'GET',
    path: '/tag_groups/{id}.json',
    tags: ['Tags'],
    summary: 'Get a single tag group',
    successDescription: 'notifications',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'tag_group?': type({
        'id?': 'number.integer',
        'name?': 'string',
        'one_per_topic?': 'boolean',
        'parent_tag_name?': 'unknown[]',
        'permissions?': type({ 'everyone?': 'number.integer' }),
        'tag_names?': 'unknown[]',
      }),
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
  .input(type({ id: type('string'), 'name?': type('string') }))
  .output(
    type({
      'success?': 'string',
      'tag_group?': type({
        'id?': 'number.integer',
        'name?': 'string',
        'one_per_topic?': 'boolean',
        'parent_tag_name?': 'unknown[]',
        'permissions?': type({ 'everyone?': 'number.integer' }),
        'tag_names?': 'unknown[]',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
