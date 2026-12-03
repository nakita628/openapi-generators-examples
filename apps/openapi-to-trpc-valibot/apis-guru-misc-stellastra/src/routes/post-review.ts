import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const postReviewRouter = t.router({
  postPostReview: t.procedure
    .input(
      v.object({
        user_email: v.pipe(
          v.string(),
          v.description(
            "User's email must exist and must not use a professional domain (I.E., not from a free service).",
          ),
        ),
        user_name: v.optional(v.string()),
        rating: v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.string(), v.metadata({ examples: ['Review posted successfully'] })),
          }),
        ),
        v.description(''),
        v.metadata({ examples: [{ data: 'Review posted successfully' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
