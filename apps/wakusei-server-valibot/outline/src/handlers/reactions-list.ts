import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      v.object({
        commentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the comment to list reactions for.'),
        ),
      }),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(ReactionSchema),
        pagination: PaginationSchema,
        policies: v.array(PolicySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
