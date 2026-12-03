import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginationSchema, PolicySchema, ReactionSchema } from '../components'

const t = initTRPC.create()

export const reactionsListRouter = t.router({
  postReactionsList: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
