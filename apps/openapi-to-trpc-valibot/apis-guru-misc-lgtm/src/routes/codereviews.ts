import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CodeReviewSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const codereviewsRouter = t.router({
  postCodereviewsProjectId: t.procedure
    .input(
      v.object({
        'project-id': v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        base: v.string(),
        'external-id': v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        'review-url': v.optional(v.string()),
        'callback-url': v.optional(v.string()),
        'callback-secret': v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCodereviewsReviewId: t.procedure
    .input(v.object({ 'review-id': v.string() }))
    .output(v.array(CodeReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
