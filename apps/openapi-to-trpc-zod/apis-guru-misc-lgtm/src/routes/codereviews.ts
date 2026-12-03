import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CodeReviewSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const codereviewsRouter = t.router({
  postCodereviewsProjectId: t.procedure
    .input(
      z.object({
        'project-id': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        base: z.string(),
        'external-id': z.int32(),
        'review-url': z.string().exactOptional(),
        'callback-url': z.string().exactOptional(),
        'callback-secret': z.string().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCodereviewsReviewId: t.procedure
    .input(z.object({ 'review-id': z.string() }))
    .output(z.array(CodeReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
