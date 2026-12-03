import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaginationSchema, PolicySchema, ReactionSchema } from '../components'

export const postReactionsList = os
  .route({
    method: 'POST',
    path: '/reactions.list',
    tags: ['Reactions'],
    summary: 'List reactions',
    description: 'List the emoji reactions that have been added to a comment.',
  })
  .input(
    type(PaginationSchema).and(
      type({
        commentId: type('string.uuid').describe(
          'Identifier for the comment to list reactions for.',
        ),
      }),
    ),
  )
  .output(
    type({
      'data?': type(ReactionSchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
