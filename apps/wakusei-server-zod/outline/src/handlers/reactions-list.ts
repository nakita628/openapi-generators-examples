import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.intersection(
      PaginationSchema,
      z.object({
        commentId: z
          .uuid()
          .meta({ description: 'Identifier for the comment to list reactions for.' }),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(ReactionSchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
