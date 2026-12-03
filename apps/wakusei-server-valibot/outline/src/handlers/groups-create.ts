import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.metadata({ examples: ['Designers'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
          v.description('A short description of the group.'),
        ),
      ),
      icon: v.optional(
        v.pipe(v.nullable(v.string()), v.description('An icon or emoji to use as the group icon.')),
      ),
      color: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
          v.description('The color of the group icon in hex format.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: GroupSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
