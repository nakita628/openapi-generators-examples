import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupSchema, PolicySchema } from '../components'

export const postGroupsCreate = os
  .route({
    method: 'POST',
    path: '/groups.create',
    tags: ['Groups'],
    summary: 'Create a group',
    description:
      'Create a new group with the specified name. Groups can be used to organize users and assign collection permissions to multiple users at once.',
  })
  .input(
    type({
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      )
        .or('null')
        .describe('A short description of the group.'),
      'icon?': type('string | null').describe('An icon or emoji to use as the group icon.'),
      'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
        .or('null')
        .describe('The color of the group icon in hex format.'),
    }),
  )
  .output(type({ 'data?': GroupSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
