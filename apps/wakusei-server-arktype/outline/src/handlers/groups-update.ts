import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupSchema, PolicySchema } from '../components'

export const postGroupsUpdate = os
  .route({
    method: 'POST',
    path: '/groups.update',
    tags: ['Groups'],
    summary: 'Update a group',
    description:
      "Update an existing group's name. The group is identified by its unique identifier.",
  })
  .input(
    type({
      id: 'string.uuid',
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'icon?': type('string | null').describe('An icon or emoji to use as the group icon.'),
      'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
        .or('null')
        .describe('The color of the group icon in hex format.'),
    }),
  )
  .output(type({ 'data?': GroupSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
