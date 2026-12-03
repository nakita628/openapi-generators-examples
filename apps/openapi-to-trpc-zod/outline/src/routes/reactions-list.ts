import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, PolicySchema, ReactionSchema } from '../components'

const t = initTRPC.create()

export const reactionsListRouter = t.router({
  postReactionsList: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
