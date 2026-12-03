import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const postReviewRouter = t.router({
  postPostReview: t.procedure
    .input(
      z.object({
        user_email: z
          .string()
          .meta({
            description:
              "User's email must exist and must not use a professional domain (I.E., not from a free service).",
          }),
        user_name: z.string().exactOptional(),
        rating: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
      }),
    )
    .output(
      z
        .object({
          data: z
            .string()
            .meta({ examples: ['Review posted successfully'] })
            .exactOptional(),
        })
        .meta({ description: '', examples: [{ data: 'Review posted successfully' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
